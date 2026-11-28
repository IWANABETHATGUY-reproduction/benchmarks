import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component166 } from '../c1/c166';
import { Component167 } from '../c1/c167';
import { Component168 } from '../c1/c168';

interface Item55<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode55 { Compact, Expanded, Hidden }

export interface Component55Props extends BaseProps {
  label?: string;
  initialMode?: Mode55;
  children?: ReactNode;
}

function computeItems55(seed: number, size: number): Item55[] {
  const items: Item55[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 677) % 997 });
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

export function Component55({ id, depth, className, onSelect, label = 'Component 55', initialMode = Mode55.Compact }: Component55Props) {
  const [mode, setMode] = useState<Mode55>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems55(677, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode55.Compact ? Mode55.Expanded : Mode55.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode55.Hidden) return null;

  return (
    <section className={classNames('component-55', className, mode === Mode55.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode55.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component166 id={id + '-166'} depth={depth + 1} onSelect={onSelect} />
        <Component167 id={id + '-167'} depth={depth + 1} onSelect={onSelect} />
        <Component168 id={id + '-168'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
