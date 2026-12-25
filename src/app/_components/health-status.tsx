"use client";

import messages from "@/messages/en.json";
import { api } from "@/trpc/react";

const HealthStatus = () => {
  const health = api.health.check.useQuery(undefined, { retry: false });

  if (health.error) {
    return (
      <p role="alert" className="text-destructive">
        {health.error.message}
      </p>
    );
  }

  return <p role="status">{health.data ?? messages.home.checking}</p>;
};

export default HealthStatus;
