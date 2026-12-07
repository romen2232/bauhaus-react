"use client";

import { CalendarDate } from "@internationalized/date";
import {
  DateStripPlayful,
  DateStripSoft,
  DateStripSwiss,
  TablePlayful,
  TableSoft,
  TableSwiss,
} from "bauhaus-react";

// These components take props React cannot serialise from a server component to a client
// component: `start` is a CalendarDate instance and `getRowId` is a function. A server page
// cannot build them inline, so this client wrapper does. Every other export renders from page.tsx.
type Row = { id: string; name: string };
const start = new CalendarDate(2026, 11, 16);
const columns = [{ id: "name" as const, label: "Name", isRowHeader: true }];
const rows: Row[] = [{ id: "a", name: "Aurora" }];
const getRowId = (row: Row) => row.id;

export function ClientOnlyProps() {
  return (
    <>
      <DateStripPlayful label="Day" start={start} />
      <DateStripSoft label="Day" start={start} />
      <DateStripSwiss label="Day" start={start} />
      <TablePlayful columns={columns} rows={rows} getRowId={getRowId} aria-label="Projects" />
      <TableSoft columns={columns} rows={rows} getRowId={getRowId} aria-label="Projects" />
      <TableSwiss columns={columns} rows={rows} getRowId={getRowId} aria-label="Projects" />
    </>
  );
}
