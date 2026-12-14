# NYHA class III or IV in adults with type 2 diabetes

This research demonstration compares two fixed logistic equations for concurrent New York Heart Association class III or IV versus I or II in adults who have an assigned functional class. The five inputs are age, sex, albumin in g/L, urea in mmol/L and NT-proBNP in pg/mL. The comparator uses NT-proBNP alone.

The study used an exploratory internal test sample from one hospital. The equations have no external validation and cannot diagnose heart failure, determine a patient's clinical functional class or predict future events. Do not use these estimates for medical decisions.

## Reproducing the demonstration

Install the packages in `requirements.txt` and run `streamlit run app.py`. To use the calculator offline, open `calculator.html` in a browser with `model.js` in the same folder. For a basic implementation check run `node test.js`.

The default inputs are fictional. The example gives 65.7% for the five-variable equation and 63.9% for the single-marker equation. Each probability is compared with its own development cutoff before rounding. This difference in probabilities is not a measure of incremental performance.

The source includes only the two fitted equations and the interface. All calculations use JavaScript in the browser. The calculator does not submit form entries to the Streamlit server. Use hypothetical values only. No patient records, training data or pretrained binary objects are included.
