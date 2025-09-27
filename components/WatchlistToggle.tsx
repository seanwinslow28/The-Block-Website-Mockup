import { StarIcon, StarFilledIcon } from '@radix-ui/react-icons';
import useWatchlist from '../hooks/useWatchlist';
import { sendEvent } from '../lib/analytics';

interface WatchlistToggleProps {
  symbol: string;
}

/**
 * Button to add or remove a given symbol from the user’s watchlist. It
 * utilises the useWatchlist hook to persist state in localStorage.
 * When clicked it triggers a stub analytics event.
 */
export default function WatchlistToggle({ symbol }: WatchlistToggleProps) {
  const { isWatched, toggle } = useWatchlist();
  const watched = isWatched(symbol);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(symbol);
    sendEvent(watched ? 'watchlist_remove' : 'watchlist_add', { symbol });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={watched}
      aria-label={watched ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
      className="p-1 hover:text-brand text-muted focus:outline-none"
      data-testid="watchlist-toggle"
    >
      {watched ? <StarFilledIcon /> : <StarIcon />}
    </button>
  );
}