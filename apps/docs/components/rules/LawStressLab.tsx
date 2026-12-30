'use client';

import React, { useState } from 'react';
import { Badge, Button, Card } from '@mindulle/ui';
import { useLanguage } from '@/lib/i18n/context';
import { RULES_COPY } from '@/lib/i18n/dictionary';

type AxisKey = 'stem' | 'radius' | 'baseline';

interface AxisOption {
  value: number;
  label: string;
  canonical?: boolean;
}

interface AxisDefinition {
  key: AxisKey;
  label: string;
  unit: string;
  options: AxisOption[];
}

const AXES: AxisDefinition[] = [
  {
    key: 'stem',
    label: 'Stem',
    unit: 'px',
    options: [
      { value: 1, label: '1px' },
      { value: 2, label: '2px', canonical: true },
      { value: 4, label: '4px' },
    ],
  },
  {
    key: 'radius',
    label: 'Radius',
    unit: 'px',
    options: [
      { value: 0, label: '0px' },
      { value: 4, label: '4px', canonical: true },
      { value: 20, label: '20px' },
    ],
  },
  {
    key: 'baseline',
    label: 'Baseline Grid',
    unit: 'px',
    options: [
      { value: 4, label: '4px' },
      { value: 6, label: '6px', canonical: true },
      { value: 12, label: '12px' },
    ],
  },
];

type LabValues = Record<AxisKey, number>;

const CANONICAL: LabValues = { stem: 2, radius: 4, baseline: 6 };

export function LawStressLab() {
  const [values, setValues] = useState<LabValues>(CANONICAL);
  const { lang } = useLanguage();
  const labCopy = RULES_COPY[lang].lab;
  const canonical = AXES.every((axis) => values[axis.key] === CANONICAL[axis.key]);

  const setAxis = (key: AxisKey, value: number) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const reset = () => setValues(CANONICAL);

  return (
    <section
      id="law-stress-lab"
      aria-labelledby="law-stress-lab-heading"
      data-law-lab=""
      data-law-verdict={canonical ? 'canonical' : 'deviation'}
      className="mds-law-lab mds-blueprint-grid relative overflow-hidden rounded-sm border-2 border-fd-border bg-fd-background text-left"
    >
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-fd-border px-4 py-3 sm:px-5">
        <div>
          <span className="block font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary mb-1">
            Interactive Lab · Break the Law
          </span>
          <h2
            id="law-stress-lab-heading"
            className="font-cinematic text-2xl font-normal leading-tight tracking-tight text-fd-foreground m-0 break-keep"
          >
            {labCopy.heading}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            data-law-verdict-badge=""
            variant="spec"
            tone="tinted"
            color={canonical ? 'success' : 'danger'}
            statusDot
          >
            {canonical ? labCopy.verdictCanonical : labCopy.verdictDeviation}
          </Badge>
          <button
            type="button"
            data-law-reset=""
            onClick={reset}
            className="mds-focus-ring inline-flex min-h-11 sm:min-h-10 items-center justify-center rounded-sm border-2 border-fd-border bg-fd-background px-3 font-mono text-xs-tight font-semibold text-fd-foreground transition-colors hover:border-brand-primary cursor-pointer"
          >
            {labCopy.resetButton}
          </button>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5">
        <div className="space-y-4 border-b-2 border-fd-border p-4 sm:p-5 lg:col-span-3 lg:border-b-0 lg:border-r-2">
          {AXES.map((axis) => {
            const value = values[axis.key];
            const index = axis.options.findIndex((option) => option.value === value);
            const isAxisCanonical = value === CANONICAL[axis.key];
            const inputId = `law-lab-${axis.key}`;
            return (
              <div key={axis.key} data-law-axis={axis.key} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor={inputId}
                    className="font-mono text-xs-tight font-semibold uppercase tracking-label text-fd-muted-foreground"
                  >
                    {axis.label}
                  </label>
                  <span className="font-mono text-xs-tight font-semibold text-fd-foreground">
                    {value}
                    {axis.unit} · {isAxisCanonical ? 'Canonical' : 'Deviation'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:flex-nowrap">
                  <input
                    id={inputId}
                    type="range"
                    min={0}
                    max={axis.options.length - 1}
                    step={1}
                    value={index < 0 ? 0 : index}
                    aria-label={labCopy.sliderAria(axis.label)}
                    aria-valuetext={`${value}${axis.unit}`}
                    data-law-slider={axis.key}
                    onChange={(event) =>
                      setAxis(
                        axis.key,
                        axis.options[Number(event.target.value)]?.value ?? CANONICAL[axis.key]
                      )
                    }
                    className="mds-law-lab__range min-w-28 flex-1"
                  />
                  <div
                    role="group"
                    aria-label={labCopy.presetGroupAria(axis.label)}
                    className="flex flex-wrap items-center gap-1"
                  >
                    {axis.options.map((option, optionIndex) => {
                      const active = option.value === value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          data-law-preset={`${axis.key}-${optionIndex}`}
                          aria-pressed={active}
                          aria-label={`${option.label}${option.canonical ? ' [Canonical]' : ''}`}
                          onClick={() => setAxis(axis.key, option.value)}
                          className={`mds-focus-ring inline-flex min-h-11 sm:min-h-10 items-center justify-center rounded-sm border-2 px-2 font-mono text-xs-tight transition-colors cursor-pointer ${
                            active
                              ? 'border-brand-primary bg-brand-primary font-semibold text-text-inverse'
                              : 'border-fd-border bg-fd-background text-fd-foreground hover:border-brand-primary'
                          }`}
                        >
                          {option.canonical ? `${option.label} [Canonical]` : option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-xs-tight font-semibold uppercase tracking-label text-brand-primary">
              Live @mindulle/ui Sample
            </span>
            <span className="font-mono text-xs-tight text-fd-muted-foreground">
              Card · Button · Badge
            </span>
          </div>

          <div className="flex flex-1 items-center justify-center py-1">
            <Card
              data-law-sample="card"
              className="mds-law-lab__card w-full max-w-md"
              style={
                {
                  borderWidth: `${values.stem}px`,
                  borderRadius: `${values.radius}px`,
                  '--mds-law-baseline': `${values.baseline}px`,
                } as React.CSSProperties
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge
                  data-law-sample="badge"
                  variant="label"
                  tone="hairline"
                  color="neutral"
                  style={{
                    borderWidth: `${values.stem}px`,
                    borderRadius: `${values.radius}px`,
                  }}
                >
                  MDS · ED. 06
                </Badge>
                <span className="font-mono text-xs-tight text-fd-muted-foreground">
                  {values.stem}px / {values.radius}px / {values.baseline}px
                </span>
              </div>
              <div className="font-cinematic text-3xl leading-tight tracking-tight text-fd-foreground">
                Aa 가나다
              </div>
              <p className="m-0 text-xs-tight leading-relaxed text-text-secondary break-keep">
                {labCopy.sampleBody}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  data-law-sample="button"
                  variant="secondary"
                  size="sm"
                  style={{
                    borderWidth: `${values.stem}px`,
                    borderRadius: `${values.radius}px`,
                  }}
                >
                  {labCopy.sampleButton}
                </Button>
                <span className="font-mono text-xs-tight text-fd-muted-foreground">
                  {canonical ? labCopy.verdictCanonical : labCopy.verdictDeviation}
                </span>
              </div>
            </Card>
          </div>

          <p className="m-0 text-xs-tight leading-relaxed text-text-secondary break-keep">
            {labCopy.footerHelp}
          </p>
        </div>
      </div>
    </section>
  );
}
