import React, { forwardRef, useImperativeHandle } from 'react';

const SubscriptionCheck = forwardRef((props, ref) => {
  useImperativeHandle(ref, () => ({
    checkSubscription: () => true,
  }));

  return null;
});

export default SubscriptionCheck;
