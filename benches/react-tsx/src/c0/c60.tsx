import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component181 } from '../c1/c181';
import { Component182 } from '../c1/c182';
import { Component183 } from '../c1/c183';

interface Item60<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode60 { Compact, Expanded, Hidden }

export interface Component60Props extends BaseProps {
  label?: string;
  initialMode?: Mode60;
  children?: ReactNode;
}

function computeItems60(seed: number, size: number): Item60[] {
  const items: Item60[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 834) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component60({ id, depth, className, onSelect, label = 'Component 60', initialMode = Mode60.Compact }: Component60Props) {
  const [mode, setMode] = useState<Mode60>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems60(834, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode60.Compact ? Mode60.Expanded : Mode60.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode60.Hidden) return null;

  return (
    <section className={classNames('component-60', className, mode === Mode60.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode60.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component181 id={id + '-181'} depth={depth + 1} onSelect={onSelect} />
        <Component182 id={id + '-182'} depth={depth + 1} onSelect={onSelect} />
        <Component183 id={id + '-183'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
