'use client';

import React from 'react';
import { Store, Bell, Shield, Palette } from 'lucide-react';

const sections = [
  {
    icon: Store,
    title: 'معلومات المتجر',
    fields: [
      { label: 'اسم المتجر', value: 'شوقر بيوتي', type: 'text' },
      { label: 'البريد الإلكتروني', value: 'info@sugarbeauty.com', type: 'email' },
      { label: 'رقم الهاتف', value: '+966 50 123 4567', type: 'tel' },
      { label: 'العنوان', value: 'الرياض، المملكة العربية السعودية', type: 'text' },
    ],
  },
  {
    icon: Bell,
    title: 'الإشعارات',
    fields: [
      { label: 'إشعارات الطلبات الجديدة', value: '', type: 'toggle', checked: true },
      { label: 'إشعارات نفاد المخزون', value: '', type: 'toggle', checked: true },
      { label: 'إشعارات التقييمات', value: '', type: 'toggle', checked: false },
    ],
  },
  {
    icon: Shield,
    title: 'الأمان',
    fields: [
      { label: 'كلمة المرور الحالية', value: '', type: 'password' },
      { label: 'كلمة المرور الجديدة', value: '', type: 'password' },
      { label: 'تأكيد كلمة المرور', value: '', type: 'password' },
    ],
  },
];

export default function AdminSettingsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-crimson">الإعدادات</h1>
        <p className="text-text-muted text-sm mt-1">إدارة إعدادات المتجر والحساب</p>
      </div>

      <div className="space-y-6 max-w-3xl">
        {sections.map((section) => (
          <div key={section.title} className="admin-card">
            <div className="flex items-center gap-3 p-5 border-b border-sugar-border">
              <div className="w-9 h-9 rounded-xl bg-pink-100 text-pink flex items-center justify-center">
                <section.icon size={18} />
              </div>
              <h2 className="font-bold text-text-primary">{section.title}</h2>
            </div>
            <div className="p-5 space-y-4">
              {section.fields.map((field) => (
                <div key={field.label}>
                  {field.type === 'toggle' ? (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-primary">{field.label}</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={'checked' in field ? field.checked : false}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-pink peer-focus:ring-2 peer-focus:ring-pink/20 transition-colors after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full" />
                      </label>
                    </div>
                  ) : (
                    <div>
                      <label className="text-sm text-text-muted mb-1.5 block">{field.label}</label>
                      <input
                        type={field.type}
                        defaultValue={field.value}
                        className="input-field w-full"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Theme Preview */}
        <div className="admin-card">
          <div className="flex items-center gap-3 p-5 border-b border-sugar-border">
            <div className="w-9 h-9 rounded-xl bg-pink-100 text-pink flex items-center justify-center">
              <Palette size={18} />
            </div>
            <h2 className="font-bold text-text-primary">ألوان العلامة التجارية</h2>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { name: 'وردي رئيسي', color: '#E91E8C' },
                { name: 'قرمزي غامق', color: '#880E4F' },
                { name: 'وردي فاتح', color: '#FCE4EC' },
                { name: 'حدود البطاقات', color: '#F8BBD0' },
              ].map((c) => (
                <div key={c.name} className="text-center">
                  <div
                    className="w-full aspect-square rounded-xl border border-sugar-border mb-2"
                    style={{ backgroundColor: c.color }}
                  />
                  <p className="text-xs font-medium text-text-primary">{c.name}</p>
                  <p className="text-[10px] text-text-muted">{c.color}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="btn-primary px-10">حفظ التغييرات</button>
        </div>
      </div>
    </div>
  );
}
