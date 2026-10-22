import React, { useEffect, useState } from "react";
import Prayer from "../prayer/Prayer";
import img from "../../image/download.jpg";
import {
  Alert,
  Box,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import moment from "moment";
import "moment/locale/ar";
import axios from "axios";

moment.locale("ar");
// keep Western digits so the date matches the prayer times coming from the API
moment.updateLocale("ar", { postformat: (string) => string });

const availableCities = [
  { displayName: "القاهرة", apiName: "Cairo", country: "EG" },
  { displayName: "الرياض", apiName: "Riyadh", country: "SA" },
  { displayName: "عمّان", apiName: "Amman", country: "JO" },
  { displayName: "الرباط", apiName: "Rabat", country: "MA" },
  { displayName: "القدس", apiName: "Jerusalem", country: "PS" },
];

const prayersArray = [
  { key: "Fajr", displayName: "الفجر" },
  { key: "Dhuhr", displayName: "الظهر" },
  { key: "Asr", displayName: "العصر" },
  { key: "Maghrib", displayName: "المغرب" },
  { key: "Isha", displayName: "العشاء" },
];

const pad = (n) => String(n).padStart(2, "0");

export default function Maincontent() {
  const [nextPrayerIndex, setNextPrayerIndex] = useState(0);
  const [timings, setTimings] = useState({
    Fajr: "04:52",
    Dhuhr: "11:38",
    Asr: "14:44",
    Maghrib: "17:04",
    Isha: "18:34",
  });
  const [remainingTime, setRemainingTime] = useState("");
  const [today, setToday] = useState("");
  const [error, setError] = useState("");
  const [selectedCity, setSelectedCity] = useState(availableCities[0]);

  useEffect(() => {
    let cancelled = false;

    const getTimings = async () => {
      try {
        const response = await axios.get(
          "https://api.aladhan.com/v1/timingsByCity",
          {
            params: {
              city: selectedCity.apiName,
              country: selectedCity.country,
            },
          }
        );
        if (!cancelled) {
          setTimings(response.data.data.timings);
          setError("");
        }
      } catch (e) {
        if (!cancelled) {
          setError("تعذر تحميل مواقيت الصلاة، تحقق من اتصالك بالإنترنت.");
        }
      }
    };

    getTimings();
    return () => {
      cancelled = true;
    };
  }, [selectedCity]);

  useEffect(() => {
    const setupCountdownTimer = () => {
      const momentNow = moment();
      setToday(momentNow.format("Do MMMM YYYY | h:mm a"));

      // the next prayer is the first one still ahead today, otherwise tomorrow's Fajr
      let prayerIndex = prayersArray.findIndex((prayer) =>
        moment(timings[prayer.key], "HH:mm").isAfter(momentNow)
      );
      if (prayerIndex === -1) prayerIndex = 0;
      setNextPrayerIndex(prayerIndex);

      const nextPrayerMoment = moment(
        timings[prayersArray[prayerIndex].key],
        "HH:mm"
      );
      if (nextPrayerMoment.isBefore(momentNow)) {
        nextPrayerMoment.add(1, "day");
      }

      const duration = moment.duration(nextPrayerMoment.diff(momentNow));
      setRemainingTime(
        `${pad(Math.floor(duration.asHours()))}:${pad(
          duration.minutes()
        )}:${pad(duration.seconds())}`
      );
    };

    setupCountdownTimer();
    const interval = setInterval(setupCountdownTimer, 1000);
    return () => clearInterval(interval);
  }, [timings]);

  const handleCityChange = (event) => {
    const cityObject = availableCities.find(
      (city) => city.apiName === event.target.value
    );
    setSelectedCity(cityObject);
  };

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "center", sm: "flex-start" },
          textAlign: { xs: "center", sm: "start" },
          gap: 2,
        }}
      >
        <div>
          <Typography
            variant="h3"
            component="h1"
            sx={{ fontSize: { xs: "2rem", md: "3rem" }, fontWeight: 700 }}
          >
            {selectedCity.displayName}
          </Typography>
          <Typography
            variant="h6"
            component="h2"
            sx={{ fontSize: { xs: "1rem", md: "1.25rem" } }}
          >
            {today}
          </Typography>
        </div>

        <div>
          <Typography
            variant="h6"
            component="h2"
            sx={{ fontSize: { xs: "1rem", md: "1.25rem" } }}
          >
            متبقي حتى صلاة {prayersArray[nextPrayerIndex].displayName}
          </Typography>
          <Typography
            variant="h3"
            component="p"
            dir="ltr"
            sx={{
              fontSize: { xs: "2rem", md: "3rem" },
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {remainingTime}
          </Typography>
        </div>
      </Box>

      <Divider sx={{ my: 3 }} />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2} justifyContent="center">
        {prayersArray.map((prayer, index) => (
          <Grid item key={prayer.key} xs={6} sm={4} md={2.4}>
            <Prayer
              name={prayer.displayName}
              time={timings[prayer.key]}
              img={img}
              active={index === nextPrayerIndex}
            />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <FormControl sx={{ width: { xs: "100%", sm: 300 } }}>
          <InputLabel id="city-select-label">المدينة</InputLabel>
          <Select
            labelId="city-select-label"
            id="city-select"
            value={selectedCity.apiName}
            label="المدينة"
            onChange={handleCityChange}
          >
            {availableCities.map((city) => (
              <MenuItem key={city.apiName} value={city.apiName}>
                {city.displayName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
}
