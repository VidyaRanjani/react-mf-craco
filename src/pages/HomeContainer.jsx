import React, { Suspense } from "react";

const RemoteHome = React.lazy(() => import("remote/Home")); // matches the exposed module

export default function HomeContainer() {
  return (
    <Suspense fallback={<div>Loading Home...</div>}>
      <RemoteHome />
    </Suspense>
  );
}
