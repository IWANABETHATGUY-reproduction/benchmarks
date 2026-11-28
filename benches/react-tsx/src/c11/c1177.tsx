import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3532 } from '../c35/c3532';
import { Component3533 } from '../c35/c3533';
import { Component3534 } from '../c35/c3534';

interface Item1177<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1177 { Compact, Expanded, Hidden }

export interface Component1177Props extends BaseProps {
  label?: string;
  initialMode?: Mode1177;
  children?: ReactNode;
}

function computeItems1177(seed: number, size: number): Item1177[] {
  const items: Item1177[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 233) % 997 });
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

export function Component1177({ id, depth, className, onSelect, label = 'Component 1177', initialMode = Mode1177.Compact }: Component1177Props) {
  const [mode, setMode] = useState<Mode1177>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1177(233, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1177.Compact ? Mode1177.Expanded : Mode1177.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1177.Hidden) return null;

  return (
    <section className={classNames('component-1177', className, mode === Mode1177.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1177.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3532 id={id + '-3532'} depth={depth + 1} onSelect={onSelect} />
        <Component3533 id={id + '-3533'} depth={depth + 1} onSelect={onSelect} />
        <Component3534 id={id + '-3534'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
