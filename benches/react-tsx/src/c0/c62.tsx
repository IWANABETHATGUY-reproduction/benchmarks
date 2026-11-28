import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component187 } from '../c1/c187';
import { Component188 } from '../c1/c188';
import { Component189 } from '../c1/c189';

interface Item62<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode62 { Compact, Expanded, Hidden }

export interface Component62Props extends BaseProps {
  label?: string;
  initialMode?: Mode62;
  children?: ReactNode;
}

function computeItems62(seed: number, size: number): Item62[] {
  const items: Item62[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 114) % 997 });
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

export function Component62({ id, depth, className, onSelect, label = 'Component 62', initialMode = Mode62.Compact }: Component62Props) {
  const [mode, setMode] = useState<Mode62>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems62(114, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode62.Compact ? Mode62.Expanded : Mode62.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode62.Hidden) return null;

  return (
    <section className={classNames('component-62', className, mode === Mode62.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode62.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component187 id={id + '-187'} depth={depth + 1} onSelect={onSelect} />
        <Component188 id={id + '-188'} depth={depth + 1} onSelect={onSelect} />
        <Component189 id={id + '-189'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
