# Worked examples

All places, timetables and prices below are fictional.

## Two travelers on a daily budget

**Input.** Arrive at 13:00, two travelers, ¥12,000 for the group excluding lodging. Prefer fewer transfers. Museum admission is estimated at ¥1,800 per person; local transport at ¥700 per person; dinner at ¥2,500 per person.

**Output.** Plan a single station-side district after arrival. Put the museum in an afternoon slot only if its last admission accommodates the arrival and transfer. Give an indoor station-side activity as the fallback. Group subtotal is ¥10,000, with ¥2,000 against the stated cap before any other costs. Luggage storage and any other meals remain unpriced.

## Transfer feasibility

**Input.** An intercity train is scheduled to arrive at 16:30. A separate bus leaves from another terminal at 17:00. Terminal transit is estimated at 25 minutes, and the bus requires arrival 10 minutes before departure.

**Output.** Earliest estimated terminal arrival is 16:55; the bus cutoff is 16:50. The transfer is short by at least five minutes before delays. Preserve the intercity booking and compare a later bus or a closer terminal if those schedules can be verified. Ask whether the bus reservation can be changed before relying on the alternate route.
