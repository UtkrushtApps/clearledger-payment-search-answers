import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FeaturePage } from '../pages/FeaturePage';

function response(reference: string): Response {
  return new Response(JSON.stringify({
    items: [{
      id: reference,
      reference,
      customerName: 'Aster Market GmbH',
      customerEmail: null,
      amountMinor: 1000,
      currency: 'EUR',
      status: 'captured',
      createdAt: '2025-01-01T00:00:00Z',
      archivedAt: null
    }],
    page: 1,
    limit: 20,
    total: 1,
    totalPages: 1
  }), { status: 200, headers: { 'content-type': 'application/json' } });
}

describe('payment search page', () => {
  it('settles on the newest search during rapid input', async () => {
    const resolvers: Array<(value: Response) => void> = [];
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>((resolve) => resolvers.push(resolve))));
    const user = userEvent.setup();

    render(<FeaturePage />);
    const input = screen.getByRole('textbox');

    await user.type(input, 'INV');
    expect(resolvers.length).toBe(1);

    await user.type(input, 'X');
    expect(resolvers.length).toBe(2);

    resolvers[1]?.(response('INVX-LATEST'));
    resolvers[0]?.(response('INV-OLD'));

    expect(await screen.findByText('INVX-LATEST')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText('INV-OLD')).not.toBeInTheDocument());
  });

  it('does not issue broad searches below the minimum length', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();

    render(<FeaturePage />);
    await user.type(screen.getByRole('textbox'), 'IN');

    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByText('Enter at least three characters to search.')).toBeInTheDocument();
  });
});
