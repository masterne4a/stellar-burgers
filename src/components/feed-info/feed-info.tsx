import { FC } from 'react';
import { FeedInfoUI } from '../ui/feed-info';
import { useSelector } from '../../services/store';
import {
  selectReadyOrders,
  selectPendingOrders,
  selectFeedStats
} from '../../services/Selectors/FeedsSelectors';

export const FeedInfo: FC = () => {
  const readyOrders = useSelector(selectReadyOrders);
  const pendingOrders = useSelector(selectPendingOrders);
  const feed = useSelector(selectFeedStats);

  return (
    <FeedInfoUI
      readyOrders={readyOrders}
      pendingOrders={pendingOrders}
      feed={feed}
    />
  );
};
