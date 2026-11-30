// Copyright (c) 2026, Talorim and contributors
// For license information, please see license.txt

frappe.ui.form.on("BOG Company Credential", {
	refresh(frm) {
		if (frm.is_new()) return;
		frm.add_custom_button(__("Test Connection"), () => {
			frappe.show_alert({ message: __("Contacting Bank of Georgia..."), indicator: "blue" });
			frm.call("test_connection").then((r) => {
				frm.reload_doc();
				const ok = r.message && r.message.success;
				frappe.msgprint({
					title: ok ? __("Connection OK") : __("Connection Failed"),
					indicator: ok ? "green" : "red",
					message: (r.message && r.message.message) || __("Unknown error"),
				});
			});
		});
	},
});
