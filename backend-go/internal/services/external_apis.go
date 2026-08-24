// Package services — external API integrations.
// All APIs are 100% FREE with NO API KEYS required.
// Sources: India Post API, Open-Meteo, Nominatim/OSM, Nager.Date, Razorpay IFSC.
package services

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"

	"github.com/studyj1999-ai/dak-os/backend-go/internal/models"
)

// ExternalAPIService handles all free external API calls.
type ExternalAPIService struct {
	client *http.Client
}

// NewExternalAPIService creates a new external API service.
func NewExternalAPIService() *ExternalAPIService {
	return &ExternalAPIService{
		client: &http.Client{Timeout: 15 * time.Second},
	}
}

// ─── India Post Pincode API ──────────────────────────────────────────
// Official API: https://api.postalpincode.in (free, no key)
// 1.55 lakh post offices across India.

// LookupPincode finds post offices by 6-digit PIN code.
func (s *ExternalAPIService) LookupPincode(pincode string) (*models.PincodeResult, error) {
	url := fmt.Sprintf("https://api.postalpincode.in/pincode/%s", pincode)

	body, err := s.fetchWithUserAgent(url, "DAK 360/1.0")
	if err != nil {
		return nil, err
	}

	// API returns an array with one element
	var apiResponse []struct {
		Message     string `json:"Message"`
		Status      string `json:"Status"`
		PostOffices []struct {
			Name           string `json:"Name"`
			Pincode        string `json:"Pincode"`
			District       string `json:"District"`
			State          string `json:"State"`
			Country        string `json:"Country"`
			BranchType     string `json:"BranchType"`
			DeliveryStatus string `json:"DeliveryStatus"`
			Division       string `json:"Division"`
			Region         string `json:"Region"`
			Circle         string `json:"Circle"`
		} `json:"PostOffice"`
	}

	if err := json.Unmarshal(body, &apiResponse); err != nil {
		return nil, fmt.Errorf("failed to parse pincode response: %w", err)
	}

	if len(apiResponse) == 0 {
		return &models.PincodeResult{Status: "error", Message: "No results"}, nil
	}

	r := apiResponse[0]
	result := &models.PincodeResult{
		Message: r.Message,
		Status:  r.Status,
	}

	for _, po := range r.PostOffices {
		result.PostOffices = append(result.PostOffices, models.PostOffice{
			Name:           po.Name,
			Pincode:        po.Pincode,
			District:       po.District,
			State:          po.State,
			Country:        po.Country,
			BranchType:     po.BranchType,
			DeliveryStatus: po.DeliveryStatus,
			Division:       po.Division,
			Region:         po.Region,
			Circle:         po.Circle,
		})
	}

	return result, nil
}

// LookupPostOfficeByName finds post offices by name (reverse lookup).
func (s *ExternalAPIService) LookupPostOfficeByName(name string) (*models.PincodeResult, error) {
	url := fmt.Sprintf("https://api.postalpincode.in/postoffice/%s", url.PathEscape(name))

	body, err := s.fetchWithUserAgent(url, "DAK 360/1.0")
	if err != nil {
		return nil, err
	}

	var apiResponse []struct {
		Message     string `json:"Message"`
		Status      string `json:"Status"`
		PostOffices []struct {
			Name           string `json:"Name"`
			Pincode        string `json:"Pincode"`
			District       string `json:"District"`
			State          string `json:"State"`
			BranchType     string `json:"BranchType"`
			DeliveryStatus string `json:"DeliveryStatus"`
			Division       string `json:"Division"`
			Region         string `json:"Region"`
			Circle         string `json:"Circle"`
		} `json:"PostOffice"`
	}

	if err := json.Unmarshal(body, &apiResponse); err != nil {
		return nil, fmt.Errorf("failed to parse post office response: %w", err)
	}

	if len(apiResponse) == 0 {
		return &models.PincodeResult{Status: "error", Message: "No results"}, nil
	}

	r := apiResponse[0]
	result := &models.PincodeResult{
		Message: r.Message,
		Status:  r.Status,
	}

	for _, po := range r.PostOffices {
		result.PostOffices = append(result.PostOffices, models.PostOffice{
			Name:           po.Name,
			Pincode:        po.Pincode,
			District:       po.District,
			State:          po.State,
			Country:        "India",
			BranchType:     po.BranchType,
			DeliveryStatus: po.DeliveryStatus,
			Division:       po.Division,
			Region:         po.Region,
			Circle:         po.Circle,
		})
	}

	return result, nil
}

// ─── Open-Meteo Weather API ──────────────────────────────────────────
// Free weather API: https://api.open-meteo.com (no key required)

// WMO weather codes mapped to descriptions.
var wmoCodes = map[int]string{
	0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
	45: "Fog", 48: "Depositing rime fog",
	51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
	61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
	71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow",
	80: "Slight rain showers", 81: "Moderate rain showers", 82: "Violent rain showers",
	95: "Thunderstorm", 96: "Thunderstorm with slight hail", 99: "Thunderstorm with heavy hail",
}

// GetWeather fetches current weather by coordinates.
func (s *ExternalAPIService) GetWeather(lat, lon float64) (*models.WeatherData, error) {
	url := fmt.Sprintf(
		"https://api.open-meteo.com/v1/forecast?latitude=%f&longitude=%f"+
			"&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,uv_index"+
			"&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto",
		lat, lon,
	)

	body, err := s.fetch(url)
	if err != nil {
		return nil, err
	}

	var data struct {
		Latitude  float64 `json:"latitude"`
		Longitude float64 `json:"longitude"`
		Timezone  string  `json:"timezone"`
		Current   struct {
			Temperature     float64 `json:"temperature_2m"`
			Humidity        float64 `json:"relative_humidity_2m"`
			ApparentTemp    float64 `json:"apparent_temperature"`
			IsDay           int     `json:"is_day"`
			Precipitation   float64 `json:"precipitation"`
			WeatherCode     int     `json:"weather_code"`
			CloudCover      float64 `json:"cloud_cover"`
			Pressure        float64 `json:"pressure_msl"`
			WindSpeed       float64 `json:"wind_speed_10m"`
			WindDirection   float64 `json:"wind_direction_10m"`
			UVIndex         float64 `json:"uv_index"`
		} `json:"current"`
		Daily struct {
			MaxTemp  []float64 `json:"temperature_2m_max"`
			MinTemp  []float64 `json:"temperature_2m_min"`
			Sunrise  []string  `json:"sunrise"`
			Sunset   []string  `json:"sunset"`
		} `json:"daily"`
	}

	if err := json.Unmarshal(body, &data); err != nil {
		return nil, fmt.Errorf("failed to parse weather response: %w", err)
	}

	desc := "Unknown"
	if d, ok := wmoCodes[data.Current.WeatherCode]; ok {
		desc = d
	}

	sunrise := ""
	sunset := ""
	if len(data.Daily.Sunrise) > 0 {
		sunrise = data.Daily.Sunrise[0]
	}
	if len(data.Daily.Sunset) > 0 {
		sunset = data.Daily.Sunset[0]
	}

	return &models.WeatherData{
		Latitude:      data.Latitude,
		Longitude:     data.Longitude,
		Timezone:      data.Timezone,
		Temperature:   data.Current.Temperature,
		ApparentTemp:  data.Current.ApparentTemp,
		Humidity:      data.Current.Humidity,
		WindSpeed:     data.Current.WindSpeed,
		WindDirection: data.Current.WindDirection,
		WeatherCode:   data.Current.WeatherCode,
		WeatherDesc:   desc,
		IsDay:         data.Current.IsDay == 1,
		Precipitation: data.Current.Precipitation,
		CloudCover:    data.Current.CloudCover,
		Pressure:      data.Current.Pressure,
		UVIndex:       data.Current.UVIndex,
		MaxTemp:       firstFloat(data.Daily.MaxTemp),
		MinTemp:       firstFloat(data.Daily.MinTemp),
		Sunrise:       sunrise,
		Sunset:        sunset,
	}, nil
}

// ─── Nominatim Geocoding (OpenStreetMap) ─────────────────────────────
// Free geocoding: https://nominatim.openstreetmap.org (no key required)

// Geocode converts a place name to lat/lon coordinates.
func (s *ExternalAPIService) Geocode(query string) (*models.GeocodeResult, error) {
	url := fmt.Sprintf(
		"https://nominatim.openstreetmap.org/search?q=%s&format=json&addressdetails=1&limit=1&countrycodes=in",
		url.QueryEscape(query),
	)

	body, err := s.fetchWithUserAgent(url, "DAK 360/1.0 (postal intelligence app)")
	if err != nil {
		return nil, err
	}

	var results []struct {
		Lat          string  `json:"lat"`
		Lon          string  `json:"lon"`
		DisplayName  string  `json:"display_name"`
		Type         string  `json:"type"`
		Importance   float64 `json:"importance"`
		Address      struct {
			City     string `json:"city"`
			Town     string `json:"town"`
			Village  string `json:"village"`
			State    string `json:"state"`
			Postcode string `json:"postcode"`
			Country  string `json:"country"`
		} `json:"address"`
	}

	if err := json.Unmarshal(body, &results); err != nil {
		return nil, fmt.Errorf("failed to parse geocode response: %w", err)
	}

	if len(results) == 0 {
		return nil, nil
	}

	r := results[0]
	lat := parseFloatSafe(r.Lat)
	lon := parseFloatSafe(r.Lon)

	return &models.GeocodeResult{
		Lat:         lat,
		Lon:         lon,
		DisplayName: r.DisplayName,
		Type:        r.Type,
		Importance:  r.Importance,
		Address: models.Address{
			City:     r.Address.City,
			Town:     r.Address.Town,
			Village:  r.Address.Village,
			State:    r.Address.State,
			Postcode: r.Address.Postcode,
			Country:  r.Address.Country,
		},
	}, nil
}

// ─── Nager.Date Indian Holidays ──────────────────────────────────────
// Free holiday API: https://date.nager.at (no key required)

// GetIndianHolidays fetches Indian public holidays for a given year.
func (s *ExternalAPIService) GetIndianHolidays(year int) ([]models.Holiday, error) {
	url := fmt.Sprintf("https://date.nager.at/api/v3/PublicHolidays/%d/IN", year)

	body, err := s.fetch(url)
	if err != nil {
		return nil, err
	}

	var holidays []models.Holiday
	if err := json.Unmarshal(body, &holidays); err != nil {
		return nil, fmt.Errorf("failed to parse holidays response: %w", err)
	}

	return holidays, nil
}

// ─── Razorpay IFSC Lookup ────────────────────────────────────────────
// Free IFSC API: https://ifsc.razorpay.com (no key required)

// LookupIFSC fetches bank branch details by IFSC code.
func (s *ExternalAPIService) LookupIFSC(ifsc string) (*models.BankDetails, error) {
	url := fmt.Sprintf("https://ifsc.razorpay.com/%s", ifsc)

	body, err := s.fetch(url)
	if err != nil {
		return nil, err
	}

	var data struct {
		IFSC     string `json:"IFSC"`
		Bank     string `json:"BANK"`
		Branch   string `json:"BRANCH"`
		Address  string `json:"ADDRESS"`
		City     string `json:"CITY"`
		District string `json:"DISTRICT"`
		State    string `json:"STATE"`
		MICR     string `json:"MICR"`
		RTGS     bool   `json:"RTGS"`
		NEFT     bool   `json:"NEFT"`
		IMPS     bool   `json:"IMPS"`
		UPI      bool   `json:"UPI"`
	}

	if err := json.Unmarshal(body, &data); err != nil {
		return nil, fmt.Errorf("failed to parse IFSC response: %w", err)
	}

	return &models.BankDetails{
		IFSC:     data.IFSC,
		Bank:     data.Bank,
		Branch:   data.Branch,
		Address:  data.Address,
		City:     data.City,
		District: data.District,
		State:    data.State,
		MICR:     data.MICR,
		RTGS:     data.RTGS,
		NEFT:     data.NEFT,
		IMPS:     data.IMPS,
		UPI:      data.UPI,
	}, nil
}

// ─── HTTP Helpers ────────────────────────────────────────────────────

// fetch makes a GET request and returns the response body.
func (s *ExternalAPIService) fetch(url string) ([]byte, error) {
	resp, err := s.client.Get(url)
	if err != nil {
		return nil, fmt.Errorf("HTTP request failed: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("HTTP %d from %s", resp.StatusCode, url)
	}

	return io.ReadAll(resp.Body)
}

// fetchWithUserAgent makes a GET request with a custom User-Agent header.
// Required by Nominatim and India Post APIs.
func (s *ExternalAPIService) fetchWithUserAgent(url, userAgent string) ([]byte, error) {
	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("User-Agent", userAgent)

	resp, err := s.client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("HTTP request failed: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("HTTP %d from %s", resp.StatusCode, url)
	}

	return io.ReadAll(resp.Body)
}

// ─── Utility Functions ───────────────────────────────────────────────

func firstFloat(slice []float64) float64 {
	if len(slice) > 0 {
		return slice[0]
	}
	return 0
}

func parseFloatSafe(s string) float64 {
	var f float64
	fmt.Sscanf(s, "%f", &f)
	return f
}
