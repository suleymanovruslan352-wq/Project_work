import { categories, type Filter, type Poster } from './types';
import { Icon, Back } from './Ui';
import { PosterCard } from './PosterCard';

type Props = {
  posters: Poster[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  onlyFavorites: boolean;
  query: string;
  setQuery: (value: string) => void;
  category: Filter;
  setCategory: (value: Filter) => void;
};

const filters: Filter[] = ['Все', ...categories];

export function Catalog(props: Props) {
  const { posters, favorites, toggleFavorite, onlyFavorites } = props;
  const { query, setQuery, category, setCategory } = props;

  // TODO 3. Вычислите visible по поиску и категории. В шаге 4 учтите onlyFavorites.
const visible = posters.filter(poster =>
  poster.title.toLowerCase().includes(query.trim().toLowerCase()) &&
  (category === 'Все' || poster.category === category) && (!onlyFavorites || favorites.includes(poster.id))
);

  function resetFilters() {
    setQuery('');
    setCategory('Все');
  }

  return (
    <>
      <h1>{onlyFavorites ? 'Избранное' : 'Каталог постеров'}
        <sup aria-live="polite">{visible.length}</sup>
      </h1>
      <div className="tools">
        {/* TODO 3. Подключите кнопки категорий, поле и крестик. */}
        <div className="filters">
          {filters.map(item => (
            <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>
          ))}
        </div>
        <div className="search">
          <Icon name="search" />
          <input aria-label="Поиск по названию" placeholder="Поиск по названию" value={query} onChange={event => setQuery(event.target.value)}/>
          {query && <button aria-label="Очистить поиск" onClick={() => setQuery('')}><Icon name="clear" /></button>}
        </div>
      </div>

      {/* TODO 3–4. Различайте пустое избранное и отсутствие совпадений. */}
{visible.length > 0 ? (<div className="grid">
  {visible.map(poster => {
    return (
      <PosterCard key={poster.id} poster={poster} liked={favorites.includes(poster.id)} onToggle={toggleFavorite}
      />
    );
  })}
</div>) :
onlyFavorites && favorites.length === 0 ? (
    <section className="message">
      <h2>В избранном пока пусто</h2>
      <Back />
    </section>
)
: (
  <section className="message">
    <h2>Ничего не найдено</h2>
    <button className="button" onClick={resetFilters}>
    Сбросить фильтры
    </button>
  </section>
)}

<p>Начните с App.tsx. Загружено записей: {posters.length}.</p>
      </> 
    );
}