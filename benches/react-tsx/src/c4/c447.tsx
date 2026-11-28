import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1342 } from '../c13/c1342';
import { Component1343 } from '../c13/c1343';
import { Component1344 } from '../c13/c1344';

interface Item447<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode447 { Compact, Expanded, Hidden }

export interface Component447Props extends BaseProps {
  label?: string;
  initialMode?: Mode447;
  children?: ReactNode;
}

function computeItems447(seed: number, size: number): Item447[] {
  const items: Item447[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 414) % 997 });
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

export function Component447({ id, depth, className, onSelect, label = 'Component 447', initialMode = Mode447.Compact }: Component447Props) {
  const [mode, setMode] = useState<Mode447>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems447(414, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode447.Compact ? Mode447.Expanded : Mode447.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode447.Hidden) return null;

  return (
    <section className={classNames('component-447', className, mode === Mode447.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode447.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1342 id={id + '-1342'} depth={depth + 1} onSelect={onSelect} />
        <Component1343 id={id + '-1343'} depth={depth + 1} onSelect={onSelect} />
        <Component1344 id={id + '-1344'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
