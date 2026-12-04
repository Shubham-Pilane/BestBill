import React, { useEffect, useState } from 'react';
import { Trash2, Smartphone, Mail, Clock, ShieldAlert, Send } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../services/api';
import LegalPageLayout, { PolicySection } from '../components/LegalPageLayout';

const DeleteAccountPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', reason: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Account & Data Deletion - BestBill POS';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      return toast.error('Please enter your name, registered email, and phone number.');
    }
    setSubmitting(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: `[ACCOUNT DELETION REQUEST - com.bestbill.pos] ${formData.reason || 'User requested complete account and cloud data deletion.'}`
      };
      const res = await api.post('/contact', payload);
      if (res.data?.success) {
        toast.success('Deletion request submitted. Our team will process it within 7 business days.');
        setFormData({ name: '', email: '', phone: '', reason: '' });
      } else {
        toast.error('Could not submit request. Please email bestbillsolutions@gmail.com directly.');
      }
    } catch (err) {
      toast.error('Request failed. Please email bestbillsolutions@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LegalPageLayout
      title="Account & Data Deletion"
      subtitle="Instructions to permanently delete your BestBill POS (com.bestbill.pos) account and associated local or cloud-synced data."
      lastUpdated="April 2026"
    >
      <PolicySection icon={<Smartphone size={20} color="#0ea5e9" />} title="Option 1: Instant In-App Deletion (Device Data)">
        <p>You can erase your entire local outlet profile and POS database directly inside the BestBill Android app:</p>
        <ol style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <li>Open the <strong>BestBill</strong> app on your Android phone or tablet and sign in as the outlet Owner/Admin.</li>
          <li>Open the left navigation menu (drawer/sidebar).</li>
          <li>Scroll to the bottom and tap <strong>Delete Account &amp; Data</strong>.</li>
          <li>Confirm inside the modal prompt (<strong>Delete Account &amp; Erase Data</strong>).</li>
        </ol>
        <p>
          <strong>Result:</strong> Immediately deletes your local hotel profile, menu items, billing records, customer credits, expenses, SQLite database (<code>bestbill.db</code>), and login session from the device.
        </p>
      </PolicySection>

      <PolicySection icon={<Mail size={20} color="#10b981" />} title="Option 2: Request Cloud & Account Deletion">
        <p>
          If you enabled Cloud Sync or want your registered organization record removed from our servers without opening the app, you may request deletion by:
        </p>
        <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <li>Submitting the deletion request form below, or</li>
          <li>
            Emailing{' '}
            <a href="mailto:bestbillsolutions@gmail.com?subject=BestBill%20Account%20Deletion%20Request" style={{ color: 'var(--bb-sky-text)', fontWeight: 700 }}>
              bestbillsolutions@gmail.com
            </a>{' '}
            from your registered email address with the subject <code>BestBill Account Deletion Request</code>, or
          </li>
          <li>
            Calling support at <a href="tel:+919822401802" style={{ color: 'var(--bb-sky-text)', fontWeight: 700 }}>+91 9822401802</a>.
          </li>
        </ul>
      </PolicySection>

      <PolicySection icon={<ShieldAlert size={20} color="#f59e0b" />} title="Data Deleted vs. Data Retained">
        <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <li>
            <strong>Deleted Immediately (In-App) / Within 7 Business Days (Cloud):</strong> Owner profile, outlet name, login credentials, menu catalog, synced sales summaries, cash/UPI analytics, and local SQLite POS records.
          </li>
          <li>
            <strong>Retained Only Where Strictly Required:</strong> Non-personal license billing/invoice records and hardware license status identifiers needed for tax compliance, fraud prevention, or enforcing prior license agreements.
          </li>
        </ul>
      </PolicySection>

      <PolicySection icon={<Clock size={20} color="#38bdf8" />} title="Submit Cloud Account Deletion Request">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '4px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 800, color: 'var(--bb-text-dim)', marginBottom: '6px' }}>FULL NAME *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Registered owner name"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--bb-border-card)', backgroundColor: 'var(--bb-bg-sub)', color: 'var(--bb-text-primary)', fontWeight: 600 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 800, color: 'var(--bb-text-dim)', marginBottom: '6px' }}>REGISTERED EMAIL *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="owner@example.com"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--bb-border-card)', backgroundColor: 'var(--bb-bg-sub)', color: 'var(--bb-text-primary)', fontWeight: 600 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 800, color: 'var(--bb-text-dim)', marginBottom: '6px' }}>PHONE NUMBER *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 98XXXXXXXX"
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--bb-border-card)', backgroundColor: 'var(--bb-bg-sub)', color: 'var(--bb-text-primary)', fontWeight: 600 }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 800, color: 'var(--bb-text-dim)', marginBottom: '6px' }}>OUTLET NAME / NOTES (OPTIONAL)</label>
            <textarea
              rows={3}
              value={formData.reason}
              onChange={(e) => setFormData((prev) => ({ ...prev, reason: e.target.value }))}
              placeholder="Include your outlet/hotel name or specific deletion notes..."
              style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--bb-border-card)', backgroundColor: 'var(--bb-bg-sub)', color: 'var(--bb-text-primary)', fontWeight: 600, resize: 'vertical' }}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#ef4444',
              color: '#ffffff',
              border: 'none',
              padding: '12px 22px',
              borderRadius: '10px',
              fontWeight: 800,
              fontSize: '14px',
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.7 : 1
            }}
          >
            <Trash2 size={16} />
            {submitting ? 'Submitting Request...' : 'Request Account & Data Deletion'}
            <Send size={14} />
          </button>
        </form>
      </PolicySection>
    </LegalPageLayout>
  );
};

export default DeleteAccountPage;
