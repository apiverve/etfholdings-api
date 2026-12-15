/// ETF Holdings API client for Dart/Flutter
///
/// ETF Holdings returns the portfolio an exchange-traded fund reported to the SEC on Form N-PORT: net assets, every position with its value, weight, CUSIP, ISIN, quantity and asset type, plus asset and country allocation and top-10 concentration. Look up by ETF ticker, SEC series id or CIK; unit investment trust ETFs such as SPY are covered.
///
/// For more information, visit: https://apiverve.com/marketplace/etfholdings?utm_source=dart&utm_medium=referral&utm_content=readme
library apiverve_etfholdings;

export 'src/client.dart';
export 'src/models.dart';
