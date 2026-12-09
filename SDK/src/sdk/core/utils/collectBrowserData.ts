export async function collectBrowserInformation(): Promise<{
  acceptHeader: string;
  isJavascriptEnabled: boolean;
  isJavaEnabled: boolean;
  language: string;
  acceptLanguageHeader: string;
  colourDepth: string;
  screenHeight: string;
  screenWidth: string;
  timezone: string;
  userAgent: string;
}> {
  const tzMinutes = -new Date().getTimezoneOffset();

  return {
    acceptHeader: '*/*',
    isJavascriptEnabled: true,
    isJavaEnabled: typeof navigator.javaEnabled === 'function' ? navigator.javaEnabled() : false,
    language: navigator.language || 'en',
    acceptLanguageHeader: constructAcceptLanguageHeader() || '*',
    colourDepth: String(window.screen?.colorDepth ?? 32),
    screenHeight: String(window.screen?.height ?? 0),
    screenWidth: String(window.screen?.width ?? 0),
    timezone: String(tzMinutes),
    userAgent: navigator.userAgent || 'SDK',
  };
};

function constructAcceptLanguageHeader(): string {
  const langs = navigator.languages;
  const langCount = langs.length;

  if (langCount > 1) {
    const dividend = Math.pow(10, `${langCount}`.length);
    const langPrefStr = langs.slice(1)
      .map((lang, index) => `${lang};q=${(langCount - index) / dividend}`)
      .join(', ');
    return `${langs[0]}, ${langPrefStr}`;
  }

  if (langCount > 0) {
    return langs[0];
  }

  return '';
}
