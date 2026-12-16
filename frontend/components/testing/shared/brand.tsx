"use client";

import { Button } from "@/components/testing/ui/button";

export function Brand({ onClick }: { onClick?: () => void }) {
  return <Button variant="ghost" className="brand" onClick={onClick} aria-label="SchoolOS home"><span className="brand-mark">S</span><span>SchoolOS</span></Button>;
}
