async function fetchCountries() {
  const apiUrl = "https://api.restcountries.com/countries/v5";
  const apiToken = "rc_live_3523aa9238194021b06cc5b91d176edd";
  const backupUrl ="https://raw.githubusercontent.com/apilayer/restcountries/master/src/main/resources/countriesV2.json";
  try {
    const response = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${apiToken}`
      }
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const payload = await response.json();
    const rawList = Array.isArray(payload) ? payload : payload.data;
    if (!Array.isArray(rawList) || rawList.length === 0) {
      throw new Error("Invalid data structure received from v5 API");
    }
    allCountries = normalizeCountries(rawList);
    statusMessage.classList.add("hidden");
    renderCountriesGrid(allCountries);
  } catch (primaryError) {
    try {
      const backupResponse = await fetch(backupUrl);
      if (!backupResponse.ok) {
        throw new Error(`Backup HTTP error! Status: ${backupResponse.status}`);
      }
      const backupData = await backupResponse.json();
      allCountries = normalizeCountries(backupData);
      statusMessage.classList.add("hidden");
      renderCountriesGrid(allCountries);
    } catch (backupError) {
      statusMessage.textContent =
        "Failed to load countries. Please check your connection and refresh the page.";
      statusMessage.classList.remove("hidden");
    }
  }
}
