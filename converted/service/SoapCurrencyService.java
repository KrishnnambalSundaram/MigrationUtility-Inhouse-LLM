package service;

public class SoapCurrencyService {
    public BigDecimal convertUsdToInr(BigDecimal amountUsd) {
        return amountUsd.multiply(new BigDecimal("83.0")); // mock
    }
}