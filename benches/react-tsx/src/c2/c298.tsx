import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component895 } from '../c8/c895';
import { Component896 } from '../c8/c896';
import { Component897 } from '../c8/c897';

interface Item298<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode298 { Compact, Expanded, Hidden }

export interface Component298Props extends BaseProps {
  label?: string;
  initialMode?: Mode298;
  children?: ReactNode;
}

function computeItems298(seed: number, size: number): Item298[] {
  const items: Item298[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 871) % 997 });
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

export function Component298({ id, depth, className, onSelect, label = 'Component 298', initialMode = Mode298.Compact }: Component298Props) {
  const [mode, setMode] = useState<Mode298>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems298(871, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode298.Compact ? Mode298.Expanded : Mode298.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode298.Hidden) return null;

  return (
    <section className={classNames('component-298', className, mode === Mode298.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode298.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component895 id={id + '-895'} depth={depth + 1} onSelect={onSelect} />
        <Component896 id={id + '-896'} depth={depth + 1} onSelect={onSelect} />
        <Component897 id={id + '-897'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
