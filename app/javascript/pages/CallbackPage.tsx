import React, { useCallback, useState } from "react";
import { useRenderCount } from "../hooks/useRenderCount";

const CallbackPage = () => {
  const [count, setCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);
  useRenderCount("CallbackPage");

  const incrementCountCallback = useCallback(
    () => setCount((prev) => prev + 1),
    [],
  );

  return (
    <div>
      <p>Count: {count}</p>
      <IncrementButton increment={incrementCountCallback} />
      <p>Other Count: {otherCount}</p>
      <button onClick={() => setOtherCount((prev) => prev + 1)}>
        Increment Other Count
      </button>
    </div>
  );
};

type IncrementButtonProps = {
  increment: () => void;
};

const IncrementButton: React.FC<IncrementButtonProps> = React.memo(
  ({ increment }) => {
    useRenderCount("IncrementButton");

    return <button onClick={increment}>Increment</button>;
  },
);

export default CallbackPage;
