import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1270 } from '../c12/c1270';
import { Component1271 } from '../c12/c1271';
import { Component1272 } from '../c12/c1272';

interface Item423<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode423 { Compact, Expanded, Hidden }

export interface Component423Props extends BaseProps {
  label?: string;
  initialMode?: Mode423;
  children?: ReactNode;
}

function computeItems423(seed: number, size: number): Item423[] {
  const items: Item423[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 179) % 997 });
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

export function Component423({ id, depth, className, onSelect, label = 'Component 423', initialMode = Mode423.Compact }: Component423Props) {
  const [mode, setMode] = useState<Mode423>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems423(179, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode423.Compact ? Mode423.Expanded : Mode423.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode423.Hidden) return null;

  return (
    <section className={classNames('component-423', className, mode === Mode423.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode423.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1270 id={id + '-1270'} depth={depth + 1} onSelect={onSelect} />
        <Component1271 id={id + '-1271'} depth={depth + 1} onSelect={onSelect} />
        <Component1272 id={id + '-1272'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
