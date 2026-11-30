# Copyright (c) 2026, Talorim and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class BOGCompanyCredential(Document):
	def on_update(self):
		# Login details may have changed - drop this company's cached token.
		from bog_connector.banking.bog_api import clear_token_cache

		clear_token_cache(self.company)

	@frappe.whitelist()
	def test_connection(self):
		"""Get a token with this company's login and, if the company has an
		enabled account mapping, read one balance. Never returns the secret."""
		from bog_connector.banking.bog_api import test_company_connection

		return test_company_connection(self.company)
