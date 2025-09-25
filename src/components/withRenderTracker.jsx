import { memo, useRef } from "react";

const withRenderTracker = (WrappedComponent) => {
  return memo((props) => {
    const count = useRef(0);
    count.current += 1;
    console.log(`Компонент ${WrappedComponent.name} рендерился ${count.current} раз`);
    return <WrappedComponent {...props} />;
  });
};

export default withRenderTracker;
