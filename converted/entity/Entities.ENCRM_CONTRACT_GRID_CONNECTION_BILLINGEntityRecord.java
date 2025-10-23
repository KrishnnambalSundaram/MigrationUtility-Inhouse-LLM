* `WORCCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD`: represents an electricity connection bill record.
	* `RCCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD`: represents a contract grid connection billing record (a wrapper around the previous one).
	* `ENCRM_CONTRACT_GRID_CONNECTION_BILLING_ENTITY_RECORD`: represents an entity record related to the electricity connection bill.
	* `WORCCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD` to/from `RLCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD`.
	* `RORLCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD` to/from `ENCRM_CONTRACT_GRID_CONNECTION_BILLING_ENTITY_RECORD`.
	* `WORLCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD_LIST`: represents a list of electricity connection bill records.
	* `RLCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD_LIST`: represents a list of contract grid connection billing records (a wrapper around the previous one).
	* `WORLCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD_LIST` constructor takes an array of electricity connection bill records.
	* `RLCRM_CONTRACT_GRID_CONNECTION_BILLING_RECORD_LIST` constructor takes a contract grid connection billing record list.

Overall, this code appears to be part of a larger system for managing electricity connections and invoices. It provides classes and structures to represent data related to these connections, as well as constructors to create instances of the record list classes.