import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';

// Public directory calls (cities/branches) work with an empty key.
// Never put a real Nova Poshta account key in frontend code — use a backend
// proxy when you add pricing or waybill creation, and point NP_URL at it.
const NP_URL = 'https://api.novaposhta.ua/v2.0/json/';
const PAGE_SIZE = 50;

type MethodProperties = Record<string, string>;

type NpResponse<T> = {
  success: boolean;
  data: T;
  errors?: string[];
  info?: { totalCount?: string | number };
};

type NpCallOptions = {
  signal?: AbortSignal;
};

async function npCall<T>(
  modelName: string,
  calledMethod: string,
  methodProperties: MethodProperties,
  { signal }: NpCallOptions = {}
): Promise<NpResponse<T>> {
  const res = await fetch(NP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      apiKey: '',
      modelName,
      calledMethod,
      methodProperties,
    }),
    signal,
  });
  if (!res.ok) throw new Error(`Network error (${res.status})`);
  const json = (await res.json()) as NpResponse<T>;
  if (!json.success) {
    throw new Error(json.errors?.join('; ') || 'Nova Poshta error');
  }
  return json;
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Unknown error';
}

function isAbortError(err: unknown): boolean {
  return err instanceof Error && err.name === 'AbortError';
}

type WarehouseType = {
  Ref: string;
  Description?: string;
  DescriptionRu?: string;
};

type SettlementAddress = {
  Present: string;
  DeliveryCity: string;
  Area?: string;
};

type Warehouse = {
  Ref: string;
  Number: string;
  Description: string;
  ShortAddress: string;
  CategoryOfWarehouse?: string;
  Latitude?: string;
  Longitude?: string;
  PlaceMaxWeightAllowed?: string;
  TotalMaxWeightAllowed?: string;
  DenyToSelect?: string;
};

export type DeliveryPoint = {
  ref: string;
  number: string;
  title: string;
  address: string;
  category: string;
  latitude: string | null;
  longitude: string | null;
  maxWeight: number | null;
};

export type DeliveryCity = {
  name: string;
  cityRef: string;
  region: string;
};

export type NovaPoshtaSelection = {
  city: DeliveryCity;
  point: DeliveryPoint;
};

type PointType = 'branch' | 'postomat';

// One-time lookup of the "Поштомат" warehouse type ref (don't hardcode UUIDs).
let postomatTypeRefPromise: Promise<string | null> | undefined;

function getPostomatTypeRef(): Promise<string | null> {
  if (!postomatTypeRefPromise) {
    postomatTypeRefPromise = npCall<WarehouseType[]>(
      'Address',
      'getWarehouseTypes',
      {}
    )
      .then(({ data }) => {
        const found = (data ?? []).find((t) => {
          const text =
            `${t.Description ?? ''} ${t.DescriptionRu ?? ''}`.toLowerCase();
          return (
            (text.includes('поштомат') || text.includes('почтомат')) &&
            !text.includes('приват')
          );
        });
        return found?.Ref ?? null;
      })
      .catch((err: unknown) => {
        postomatTypeRefPromise = undefined;
        throw err;
      });
  }
  return postomatTypeRefPromise;
}

function useDebouncedValue<T>(value: T, delay = 350): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

const CATEGORY_LABEL: Record<string, string> = {
  Branch: 'Відділення',
  Postomat: 'Поштомат',
  Store: 'Пункт приймання-видачі',
};

const formatPointLabel = (point: DeliveryPoint) => {
  const streetPart = point.address.split(',').slice(1).join(',').trim();
  if (streetPart && point.title.includes(streetPart)) return point.title;
  return `${point.title} — ${point.address}`;
};

type FetchPointsArgs = {
  cityRef: string;
  pointType: PointType;
  query: string;
  page: number;
  signal?: AbortSignal;
};

async function fetchPointsPage({
  cityRef,
  pointType,
  query,
  page,
  signal,
}: FetchPointsArgs): Promise<{ items: DeliveryPoint[]; hasMore: boolean }> {
  const props: MethodProperties = {
    CityRef: cityRef,
    Limit: String(PAGE_SIZE),
    Page: String(page),
  };
  if (query) props.FindByString = query;
  if (pointType === 'postomat') {
    const ref = await getPostomatTypeRef().catch(() => null);
    if (ref) props.TypeOfWarehouseRef = ref;
  }

  const { data } = await npCall<Warehouse[]>(
    'Address',
    'getWarehouses',
    props,
    { signal }
  );

  const raw = data ?? [];
  const items = raw
    .filter((w) => {
      if (w.DenyToSelect === '1') return false;
      if (pointType === 'postomat') {
        return w.CategoryOfWarehouse === 'Postomat';
      }
      return (
        w.CategoryOfWarehouse === 'Branch' ||
        w.CategoryOfWarehouse === 'Store'
      );
    })
    .map<DeliveryPoint>((w) => ({
      ref: w.Ref,
      number: w.Number,
      title: w.Description,
      address: w.ShortAddress,
      category: w.CategoryOfWarehouse ?? 'Branch',
      latitude: w.Latitude ?? null,
      longitude: w.Longitude ?? null,
      maxWeight:
        Number(w.PlaceMaxWeightAllowed) ||
        Number(w.TotalMaxWeightAllowed) ||
        null,
    }));

  return { items, hasMore: raw.length === PAGE_SIZE };
}

const pointsKeyFor = (cityRef: string, pointType: PointType, query: string) =>
  `${cityRef}|${pointType}|${query}`;

type CityOption = DeliveryCity;

type CitiesState = {
  key: string;
  items: CityOption[];
  error: string | null;
};

type PointsState = {
  key: string;
  items: DeliveryPoint[];
  page: number;
  hasMore: boolean;
  loading: boolean;
  error: string | null;
};

export type NovaPoshtaPickerProps = {
  onChange?: (selection: NovaPoshtaSelection | null) => void;
};

export default function NovaPoshtaPicker({
  onChange,
}: NovaPoshtaPickerProps) {
  // 1. City autocomplete
  const [cityQuery, setCityQuery] = useState('');
  const [citySearch, setCitySearch] = useState('');
  const [citiesState, setCitiesState] = useState<CitiesState | null>(null);
  const [selectedCity, setSelectedCity] = useState<CityOption | null>(null);

  // 2. Delivery points
  const [type, setType] = useState<PointType>('branch');
  const [pointQuery, setPointQuery] = useState('');
  const [pointsState, setPointsState] = useState<PointsState | null>(null);
  const [selectedPoint, setSelectedPoint] = useState<DeliveryPoint | null>(
    null
  );

  const debouncedCitySearch = useDebouncedValue(citySearch, 350);
  const debouncedPointQuery = useDebouncedValue(pointQuery, 350);
  // If the input was cleared, use '' immediately instead of waiting for the debounce.
  const effectiveCitySearch = citySearch === '' ? '' : debouncedCitySearch.trim();
  const effectivePointQuery =
    pointQuery === '' ? '' : debouncedPointQuery.trim();

  // ---- City search ----
  useEffect(() => {
    if (effectiveCitySearch.length < 2) return undefined;

    const controller = new AbortController();
    const key = effectiveCitySearch;
    npCall<{ Addresses?: SettlementAddress[] }[]>(
      'AddressGeneral',
      'searchSettlements',
      { CityName: key, Limit: '20', Page: '1' },
      { signal: controller.signal }
    )
      .then(({ data }) => {
        const list = data?.[0]?.Addresses ?? [];
        setCitiesState({
          key,
          items: list.map((c) => ({
            name: c.Present,
            cityRef: c.DeliveryCity,
            region: c.Area ?? '',
          })),
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setCitiesState({ key, items: [], error: errorMessage(err) });
      });

    return () => controller.abort();
  }, [effectiveCitySearch]);

  const activeCityKey =
    effectiveCitySearch.length >= 2 ? effectiveCitySearch : '';
  const activeCitiesState =
    activeCityKey !== '' && citiesState?.key === activeCityKey
      ? citiesState
      : null;
  const cities = activeCitiesState?.items ?? [];
  const cityError = activeCitiesState?.error ?? null;
  const cityLoading = activeCityKey !== '' && activeCitiesState === null;

  // ---- Delivery points ----
  const activePointsKey = selectedCity
    ? pointsKeyFor(selectedCity.cityRef, type, effectivePointQuery)
    : '';

  useEffect(() => {
    if (!selectedCity) return undefined;

    const controller = new AbortController();
    const key = pointsKeyFor(selectedCity.cityRef, type, effectivePointQuery);
    fetchPointsPage({
      cityRef: selectedCity.cityRef,
      pointType: type,
      query: effectivePointQuery,
      page: 1,
      signal: controller.signal,
    })
      .then(({ items, hasMore }) => {
        setPointsState({
          key,
          items,
          page: 1,
          hasMore,
          loading: false,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setPointsState({
          key,
          items: [],
          page: 1,
          hasMore: false,
          loading: false,
          error: errorMessage(err),
        });
      });

    return () => controller.abort();
  }, [selectedCity, type, effectivePointQuery]);

  const activePoints =
    selectedCity && pointsState?.key === activePointsKey ? pointsState : null;
  const points = activePoints?.items ?? [];
  const pointError = activePoints?.error ?? null;
  const hasMore = activePoints?.hasMore ?? false;
  const pointsLoading =
    selectedCity !== null && (activePoints === null || activePoints.loading);

  // ---- Handlers ----
  const clearSelection = () => {
    setSelectedPoint(null);
    onChange?.(null);
  };

  const handleCityInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCityQuery(value);
    setCitySearch(value);
    if (selectedCity) {
      setSelectedCity(null);
      setPointQuery('');
      setPointsState(null);
      clearSelection();
    }
  };

  const handlePickCity = (city: CityOption) => {
    setSelectedCity(city);
    setCityQuery(city.name);
    setCitySearch('');
    setPointQuery('');
    setPointsState(null);
    clearSelection();
  };

  const handlePickPoint = (point: DeliveryPoint) => {
    if (!selectedCity) return;
    setSelectedPoint(point);
    onChange?.({ city: selectedCity, point });
  };

  const handlePointQueryChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPointQuery(e.target.value);
    if (selectedPoint) clearSelection();
  };

  const handleTypeChange = (nextType: PointType) => {
    if (nextType === type) return;
    setType(nextType);
    setPointsState(null);
    clearSelection();
  };

  const handleLoadMore = async () => {
    if (
      !selectedCity ||
      !pointsState ||
      pointsState.key !== activePointsKey ||
      pointsState.loading ||
      !pointsState.hasMore
    ) {
      return;
    }

    const key = pointsState.key;
    const nextPage = pointsState.page + 1;
    const { cityRef } = selectedCity;
    setPointsState((prev) =>
      prev && prev.key === key ? { ...prev, loading: true, error: null } : prev
    );

    try {
      const { items, hasMore: more } = await fetchPointsPage({
        cityRef,
        pointType: type,
        query: effectivePointQuery,
        page: nextPage,
      });
      setPointsState((prev) =>
        prev && prev.key === key
          ? {
              ...prev,
              items: [...prev.items, ...items],
              page: nextPage,
              hasMore: more,
              loading: false,
            }
          : prev
      );
    } catch (err: unknown) {
      setPointsState((prev) =>
        prev && prev.key === key
          ? { ...prev, loading: false, error: errorMessage(err) }
          : prev
      );
    }
  };

  return (
    <div className="flex w-full flex-col gap-4 font-['Onest'] text-black">
      {/* 1. City */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="np-city" className="text-[16px] font-bold">
          Місто
        </label>
        <input
          id="np-city"
          value={cityQuery}
          onChange={handleCityInputChange}
          placeholder="Почніть вводити назву, наприклад Київ"
          autoComplete="off"
          className="h-12 w-full border-2 border-black bg-my-white px-4 text-[16px] outline-none focus:shadow-[4px_4px_0_0_#000]"
        />
        {cityLoading && (
          <div className="text-[14px] text-[#7A7A7A]">Пошук…</div>
        )}
        {cityError && <div className="text-[14px] text-red-600">{cityError}</div>}
        {cities.length > 0 && (
          <ul className="max-h-64 overflow-auto border-2 border-black bg-my-white">
            {cities.map((c) => (
              <li
                key={c.cityRef}
                className="border-b border-black/10 last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => handlePickCity(c)}
                  className="w-full px-4 py-2.5 text-left text-[16px] hover:bg-my-background"
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 2. Branch / postomat tabs */}
      {selectedCity && (
        <div className="flex gap-2" role="tablist">
          {(['branch', 'postomat'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={type === tab}
              onClick={() => handleTypeChange(tab)}
              className={`border-2 border-black px-5 py-2 text-[16px] font-bold transition-colors ${
                type === tab
                  ? 'bg-my-dot-pink text-my-white'
                  : 'bg-my-white hover:bg-my-background'
              }`}
            >
              {tab === 'branch' ? 'Відділення' : 'Поштомат'}
            </button>
          ))}
        </div>
      )}

      {/* 3. Points list */}
      {selectedCity && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor="np-point-search" className="text-[16px] font-bold">
            {type === 'postomat' ? 'Пошук поштомата' : 'Пошук відділення'}
          </label>
          <input
            id="np-point-search"
            value={pointQuery}
            onChange={handlePointQueryChange}
            placeholder="Номер або вулиця (наприклад, 48 або Хрещатик)"
            autoComplete="off"
            className="h-12 w-full border-2 border-black bg-my-white px-4 text-[16px] outline-none focus:shadow-[4px_4px_0_0_#000]"
          />
          {pointError && (
            <div className="text-[14px] text-red-600">{pointError}</div>
          )}
          {points.length > 0 && (
            <ul className="max-h-72 overflow-auto border-2 border-black bg-my-white">
              {points.map((p) => (
                <li
                  key={p.ref}
                  className="border-b border-black/10 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => handlePickPoint(p)}
                    className={`flex w-full flex-col gap-0.5 px-4 py-2.5 text-left hover:bg-my-background ${
                      selectedPoint?.ref === p.ref ? 'bg-my-background' : ''
                    }`}
                  >
                    <strong className="text-[15px]">
                      {CATEGORY_LABEL[p.category] ?? p.category} №{p.number}
                    </strong>
                    <span className="text-[14px] text-[#555]">{p.address}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {pointsLoading && (
            <div className="text-[14px] text-[#7A7A7A]">Завантаження…</div>
          )}
          {!pointsLoading && !pointError && points.length === 0 && (
            <div className="text-[14px] text-[#7A7A7A]">Нічого не знайдено</div>
          )}
          {hasMore && !pointsLoading && (
            <button
              type="button"
              onClick={handleLoadMore}
              className="self-start border-2 border-black bg-my-white px-4 py-2 text-[15px] font-bold shadow-[4px_4px_0_0_#000] hover:bg-my-background active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            >
              Показати ще
            </button>
          )}
        </div>
      )}

      {/* 4. Selected summary */}
      {selectedPoint && selectedCity && (
        <div className="border-2 border-black bg-my-white px-4 py-3 text-[15px] shadow-[4px_4px_0_0_#000]">
          Обрано: <strong>{formatPointLabel(selectedPoint)}</strong>
        </div>
      )}
    </div>
  );
}
