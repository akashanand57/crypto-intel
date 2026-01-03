import { renderHook } from '@testing-library/react';
import useCryptoData from '../useCryptoData';


test('hook initializes safely', () => {
const { result } = renderHook(() => useCryptoData('bitcoin', 'ethereum', 7));
expect(result.current.loading).toBe(true);
});