# Solution Steps

1. Add shared payment-search constraints so the API and React client use the same maximum query length, pagination limits, default page size, and minimum client search length.

2. Validate raw Express query values before constructing the typed request. Reject arrays, decimals, negative values, unsafe integers, oversized pages, oversized limits, and overlong search strings with a predictable `400 INVALID_QUERY` response.

3. Install request logging before the JSON parser so every request, including parser failures, receives an `x-request-id`. Return structured client-safe errors and log expected 4xx failures separately from unexpected 5xx failures.

4. Keep the controller, service, and repository layers separate. Let the controller validate transport input, the service assemble the shared response contract, and the repository handle optimized data access.

5. Prepare repository records once by normalizing searchable text and sorting timestamps during module initialization. During searches, scan in stable order, count matches, and retain only the requested page rather than filtering and sorting the full data set repeatedly.

6. Add a bounded least-recently-used repository cache keyed by normalized search, page, and limit so repeated searches stay well within the latency budget without allowing unbounded memory growth.

7. In React, avoid broad one- and two-character requests. For eligible searches, create an `AbortController` for each effect and increment a request sequence number.

8. Abort the previous request during effect cleanup and verify the sequence number before dispatching success or failure. This guarantees that a late response from an older query cannot replace the newest result, even when a fetch implementation ignores abort signals.

9. Pass the abort signal through the API client, handle malformed response bodies safely, and extract server error messages only after checking their runtime shape.

10. Preserve explicit idle, loading, success, empty, and error states in the UI, while retaining existing rows during loading to avoid unnecessary visual flicker.

11. Run `npm install`, `npm run typecheck`, `npm run build`, and `npm test` (or execute `./run.sh`) to verify strict TypeScript compilation, API validation, bounded pagination, repository performance, and latest-intent rendering.

