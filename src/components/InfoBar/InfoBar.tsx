import { useEffect } from 'react';
import { useIsFetching } from '@tanstack/react-query';
import { useRouteContext } from '@tanstack/react-router';

import { InfoBarWrapper } from './InfoBar.styles';

const messageIsFetching = 'New box data is being fetched';

function InfoBar() {
  const { getStatusFieldsFromBoxQueryOptions } = useRouteContext({ from: '__root__' });
  const numberOFetches = useIsFetching({
    queryKey: getStatusFieldsFromBoxQueryOptions.queryKey,
  });

  const shouldShowInfoBar = numberOFetches > 0;

  useEffect(() => {
    if (shouldShowInfoBar) {
      document.ariaNotify?.(messageIsFetching, { priority: 'normal' });
    }
  }, [shouldShowInfoBar]);

  return shouldShowInfoBar ? <InfoBarWrapper>{messageIsFetching}</InfoBarWrapper> : null;
}

export { InfoBar };
