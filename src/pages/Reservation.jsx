import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Reservation.css";

const SERVICE_ID = "service_8bqnixf";
const TEMPLATE_ID = "template_y4qob2e";
const PUBLIC_KEY = "mt9pQuYnpIy4iskzd";

const services = ["Airport Transfer", "Point-to-Point", "Corporate Travel", "Hourly Chauffeur Service", "Special Occasion"];
const vehicleOptions = [
  ["No Preference", "No Preference — Recommend a Vehicle"],
  ["Luxury Sedan", "Luxury Sedan"],
  ["Luxury SUV", "Luxury SUV"],
  ["Mercedes-Benz Sprinter", "Mercedes-Benz Sprinter"],
  ["Stretch Limousine", "Stretch Limousine"],
];
const initial = {
  vehicle: "No Preference",
  specificVehicle: "",
  service: "", airportDirection: "pickup", airport: "", pickup: "", dropoff: "",
  date: "", time: "", passengers: "1", luggage: "0", roundTrip: "no",
  returnDate: "", returnTime: "", returnPickup: "", returnDropoff: "",
  airline: "", flightNumber: "", returnFlightNumber: "", pickupStyle: "curbside",
  hours: "", name: "", email: "", phone: "", message: "",
  billingName: "", receiptEmail: "", consent: false
};
const steps = ["Trip Details", "Passenger", "Review", "Payment"];

export default function Reservation() {
  const [data, setData] = useState(initial);
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const update = (e) => {
    const { name, type, checked, value } = e.target;
    setData((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
  };
  const isAirport = data.service === "Airport Transfer";
  const isHourly = data.service === "Hourly Chauffeur Service";
  const needsReturn = data.roundTrip === "yes";
  const today = new Date().toLocaleDateString("en-CA");
  const arriving = isAirport && data.airportDirection === "pickup";
  const departing = isAirport && data.airportDirection === "dropoff";
  const effectivePickup = arriving ? (data.pickup.trim() || data.airport.trim()) : data.pickup.trim();
  const effectiveDropoff = departing ? (data.dropoff.trim() || data.airport.trim()) : data.dropoff.trim();

  function validate(index) {
    if (index === 0) {
      if (!data.service || (!arriving && !data.pickup.trim()) || (!departing && !data.dropoff.trim()) || !data.date || !data.time || Number(data.passengers) < 1 || Number(data.luggage) < 0) return "Complete all required trip details.";
      if (data.date < today) return "Choose a service date that is not in the past.";
      if (isAirport && (!data.airport.trim() || !data.flightNumber.trim())) return "Enter the airport and flight number.";
      if (isHourly && Number(data.hours) <= 0) return "Enter the number of service hours.";
      if (needsReturn && (!data.returnDate || !data.returnTime || !data.returnPickup.trim() || !data.returnDropoff.trim())) return "Complete your return trip details.";
      if (needsReturn && (data.returnDate < data.date || (data.returnDate === data.date && data.returnTime <= data.time))) return "The return trip must be after the outbound pickup.";
    }
    if (index === 1 && (!data.name.trim() || !data.email.trim() || !data.phone.trim())) return "Enter your name, email, and phone number.";
    if (index === 3 && (!data.billingName.trim() || !data.receiptEmail.trim() || !data.consent)) return "Complete billing contact details and acknowledge the booking terms.";
    return "";
  }
  function next() {
    const issue = validate(step);
    if (issue) { setError(issue); return; }
    setError("");
    setStep((s) => Math.min(3, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function back() {
    setError("");
    setStep((s) => Math.max(0, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function submit(e) {
    e.preventDefault();
    const issue = validate(3);
    if (issue) { setError(issue); return; }
    if (sending) return;
    if ([SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY].some((value) => value.startsWith("YOUR_"))) {
      setError("Online submission is not connected yet. Please call (415) 806-6941 to request your reservation.");
      return;
    }
    setSending(true);
    setError("");
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        name: data.name, email: data.email, phone: data.phone,
        service: data.service, date: data.date, time: data.time,
        pickup: effectivePickup, dropoff: effectiveDropoff,
        passengers: data.passengers, luggage: data.luggage,
        roundTrip: needsReturn ? "Yes" : "No",
        returnDate: needsReturn ? data.returnDate : "N/A",
        returnTime: needsReturn ? data.returnTime : "N/A",
        returnPickup: needsReturn ? data.returnPickup : "N/A",
        returnDropoff: needsReturn ? data.returnDropoff : "N/A",
        airport: isAirport ? data.airport : "N/A",
        airportDirection: isAirport ? data.airportDirection : "N/A",
        airline: isAirport ? data.airline : "N/A",
        flightNumber: isAirport ? data.flightNumber : "N/A",
        returnFlightNumber: isAirport && needsReturn ? data.returnFlightNumber || "Not provided" : "N/A",
        pickupStyle: isAirport && data.airportDirection === "pickup" ? data.pickupStyle : "N/A",
        hours: isHourly ? data.hours : "N/A",
        vehicle: data.vehicle, specificVehicle: data.specificVehicle.trim() || "None", message: data.message || "None",
        billingName: data.billingName, receiptEmail: data.receiptEmail,
        paymentStatus: "No payment collected — pending confirmation"
      }, { publicKey: PUBLIC_KEY });
      setComplete(true);
      setData(initial);
    } catch (err) {
      console.error("Reservation submission failed:", err);
      setError("We couldn't send your request. Please try again or call (415) 806-6941.");
    } finally {
      setSending(false);
    }
  }

  const field = (label, name, type = "text", props = {}) => (
    <label className="reservation-field" key={name}>
      <span>{label}</span>
      <input name={name} type={type} value={data[name]} onChange={update} {...props} />
    </label>
  );
  const select = (label, name, options) => (
    <label className="reservation-field" key={name}>
      <span>{label}</span>
      <select name={name} value={data[name]} onChange={update}>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    </label>
  );
  const summary = (label, value) => <div className="reservation-summary-row" key={label}><span>{label}</span><strong>{value || "—"}</strong></div>;

  if (complete) return (
    <main className="reservation-page">
      <div className="reservation-shell reservation-success">
        <div className="reservation-success-icon">✓</div>
        <h1>Request Received</h1>
        <p>Thank you. Your reservation request has been submitted. Our team will contact you to confirm availability and pricing. No payment has been collected.</p>
        <a className="reservation-primary" href="/">Return to Home</a>
      </div>
    </main>
  );

  return (
    <main className="reservation-page">
      <div className="reservation-shell">
        <div className="reservation-heading">
          <p className="reservation-eyebrow">LUXRIDE LIMOUSINES</p>
          <h1>Reserve Your Ride</h1>
          <p>Tell us about your trip. We'll confirm availability and provide your personalized quote.</p>
        </div>
        <div className="reservation-progress" aria-label="Reservation progress">
          {steps.map((label, i) => <div className={`reservation-progress-step ${i === step ? "active" : ""} ${i < step ? "done" : ""}`} key={label} aria-current={i === step ? "step" : undefined}>
            <span className="reservation-step-number">{i < step ? "✓" : i + 1}</span><span>{label}</span>
          </div>)}
        </div>
        <form className="reservation-panel" onSubmit={submit}>
          {step === 0 && <>
            <h2>Trip Details</h2><p className="reservation-muted">Where and when can we take you?</p>
            <div className="reservation-fields">
              {select("Service Type *", "service", [["", "Select a service"], ...services.map((s) => [s, s])])}
              {select("Round Trip? *", "roundTrip", [["no", "No — One Way"], ["yes", "Yes — Round Trip"]])}
              {isAirport && <>
                {select("Airport Trip Type *", "airportDirection", [["pickup", "Airport Pickup (Arriving)"], ["dropoff", "Airport Drop-off (Departing)"]])}
                {field("Airport / Terminal *", "airport", "text", { placeholder: "e.g. SFO Terminal 2", required: true })}
              </>}
              {field(arriving ? "Pickup Address (Optional)" : "Pickup Address *", "pickup", "text", { placeholder: arriving ? "Optional: airport meeting point or terminal details" : "Street address", required: !arriving })}
              {field(departing ? "Drop-off Address (Optional)" : "Drop-off Address *", "dropoff", "text", { placeholder: departing ? "Optional: airport terminal details" : "Destination address", required: !departing })}
              {field("Pickup Date *", "date", "date", { min: today, required: true })}
              {field("Pickup Time *", "time", "time", { required: true })}
              {field("Passengers *", "passengers", "number", { min: 1, max: 14, required: true })}
              {field("Number of Luggage Items *", "luggage", "number", { min: 0, required: true })}
              {select("Preferred Vehicle Type (Optional)", "vehicle", vehicleOptions)}
              {field("Specific Vehicle Request (Optional)", "specificVehicle", "text", { placeholder: "e.g. Cadillac Escalade" })}
              {isHourly && field("Service Duration (Hours) *", "hours", "number", { min: 1, required: true })}
              {isAirport && <>
                {field("Airline (Optional)", "airline", "text", { placeholder: "e.g. United Airlines" })}
                {field("Flight Number *", "flightNumber", "text", { placeholder: "e.g. UA1234", required: true })}
                {data.airportDirection === "pickup" && select("Pickup Preference", "pickupStyle", [["curbside", "Curbside Pickup"], ["meet-and-greet", "Inside Meet & Greet"]])}
              </>}
            </div>
            <p className="reservation-muted">Vehicle preferences and specific model requests are subject to availability and passenger and luggage requirements. Our team will confirm the vehicle assignment.</p>
            {needsReturn && <section className="reservation-subsection"><h3>Return Trip</h3><div className="reservation-fields">
              {field("Return Pickup Address *", "returnPickup", "text", { placeholder: "Return pickup location", required: true })}
              {field("Return Drop-off Address *", "returnDropoff", "text", { placeholder: "Return destination", required: true })}
              {field("Return Date *", "returnDate", "date", { min: data.date || today, required: true })}
              {field("Return Time *", "returnTime", "time", { required: true })}
              {isAirport && field("Return Flight Number (if applicable)", "returnFlightNumber", "text", { placeholder: "e.g. UA4321" })}
            </div></section>}
          </>}
          {step === 1 && <>
            <h2>Passenger Information</h2><p className="reservation-muted">Who should we contact about this request?</p>
            <div className="reservation-fields">
              {field("Full Name *", "name", "text", { autoComplete: "name", required: true })}
              {field("Email Address *", "email", "email", { autoComplete: "email", required: true })}
              {field("Phone Number *", "phone", "tel", { autoComplete: "tel", required: true })}
            </div>
            <label className="reservation-field reservation-full"><span>Additional Requests</span><textarea name="message" value={data.message} onChange={update} rows={5} placeholder="Child seats, accessibility needs, special instructions, or other requests" /></label>
          </>}
          {step === 2 && <>
            <h2>Review Your Request</h2><p className="reservation-muted">Please confirm your details before proceeding. This is a request, not a confirmed booking.</p>
            <div className="reservation-summary">
              <h3>Trip</h3>
              {summary("Service", data.service)}{summary("Pickup", effectivePickup)}{summary("Drop-off", effectiveDropoff)}{summary("Date & Time", `${data.date} ${data.time}`)}
              {summary("Passengers", data.passengers)}{summary("Luggage", data.luggage)}{summary("Round Trip", needsReturn ? "Yes" : "No")}
              {needsReturn && <>{summary("Return Pickup", data.returnPickup)}{summary("Return Drop-off", data.returnDropoff)}{summary("Return Date & Time", `${data.returnDate} ${data.returnTime}`)}</>}
              {isAirport && <>{summary("Airport", data.airport)}{summary("Direction", data.airportDirection)}{summary("Airline", data.airline)}{summary("Flight", data.flightNumber)}{summary("Pickup Style", data.airportDirection === "pickup" ? data.pickupStyle : "N/A")}{needsReturn && summary("Return Flight", data.returnFlightNumber)}</>}
              {isHourly && summary("Hours", data.hours)}
              <h3>Passenger & Vehicle Assignment</h3>{summary("Preferred Vehicle", data.vehicle)}{summary("Specific Vehicle Request", data.specificVehicle.trim() || "None")}{summary("Vehicle Assignment", "Subject to availability and passenger/luggage requirements")}{summary("Name", data.name)}{summary("Email", data.email)}{summary("Phone", data.phone)}{summary("Requests", data.message || "None")}
            </div>
          </>}
          {step === 3 && <>
            <h2>Payment Details</h2>
            <p className="reservation-muted">No payment is due now. Your booking is not confirmed until our team contacts you with pricing and availability.</p>
            <div className="reservation-payment-note"><strong>Secure payment comes later.</strong><p>We do not collect or store credit card details in this form. After confirming your quote, our team can provide a secure payment link.</p></div>
            <div className="reservation-fields">
              {field("Name for Billing *", "billingName", "text", { autoComplete: "cc-name", required: true })}
              {field("Email for Receipt *", "receiptEmail", "email", { required: true })}
            </div>
            <label className="reservation-consent"><input type="checkbox" name="consent" checked={data.consent} onChange={update} required /><span>I understand this is a reservation request only. No payment has been collected and my booking is not yet confirmed.</span></label>
          </>}
          {error && <p className="reservation-error" role="alert">{error}</p>}
          <div className="reservation-actions">
            {step > 0 && <button type="button" className="reservation-secondary" onClick={back} disabled={sending}>Back</button>}
            {step < 3 ? <button type="button" className="reservation-primary" onClick={next}>Continue →</button> : <button type="submit" className="reservation-primary" disabled={sending}>{sending ? "Sending Request..." : "Finish Booking Request"}</button>}
          </div>
        </form>
        <p className="reservation-help">Need assistance? Call <a href="tel:4158066941">(415) 806-6941</a></p>
      </div>
    </main>
  );
}
