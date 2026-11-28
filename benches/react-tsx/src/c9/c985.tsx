import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2956 } from '../c29/c2956';
import { Component2957 } from '../c29/c2957';
import { Component2958 } from '../c29/c2958';

interface Item985<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode985 { Compact, Expanded, Hidden }

export interface Component985Props extends BaseProps {
  label?: string;
  initialMode?: Mode985;
  children?: ReactNode;
}

function computeItems985(seed: number, size: number): Item985[] {
  const items: Item985[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 354) % 997 });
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

export function Component985({ id, depth, className, onSelect, label = 'Component 985', initialMode = Mode985.Compact }: Component985Props) {
  const [mode, setMode] = useState<Mode985>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems985(354, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode985.Compact ? Mode985.Expanded : Mode985.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode985.Hidden) return null;

  return (
    <section className={classNames('component-985', className, mode === Mode985.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode985.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2956 id={id + '-2956'} depth={depth + 1} onSelect={onSelect} />
        <Component2957 id={id + '-2957'} depth={depth + 1} onSelect={onSelect} />
        <Component2958 id={id + '-2958'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
