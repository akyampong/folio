## From one product to an applied AI lab

I co-founded Kredentic to detect impersonation on Google Maps. We later pivoted to an AI/ML lab that builds products for enterprise teams. One question carried over from that first product. How do you tell whether two different records refer to the same thing?

## Start with the records people use

Consider a field sheet that lists a delivery by location and a ledger that records it under a supplier’s name. A person reconciling the two might check the date, quantity and spelling of the location before deciding whether the entries belong together.

That example illustrates why we start with local data. Field sheets, ledgers, lab results and call logs each have their own conventions. We collect and clean those records, then use them to define the task a model needs to perform.

## Test each decision separately

The delivery example breaks down into three different research questions.

- **Extraction.** Can a model read the date, location and quantity from each document?
- **Matching.** Can it find the corresponding ledger entry when names differ, without merging two separate deliveries?
- **Forecasting.** Given a history of reconciled deliveries, how well can it estimate future volumes?

Each question calls for a different test. A correct quantity on the wrong ledger entry still leaves someone with a reconciliation error. Evaluating extraction and matching separately helps locate the mistake.

## Fit the result into the workflow

We evaluate models against the work people actually do. When a model performs well enough for the task, we integrate its output into existing software and approval processes. In the delivery example, that could mean showing a proposed match alongside the two original records so a reviewer can check the evidence before approving it.
