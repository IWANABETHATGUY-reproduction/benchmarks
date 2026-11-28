import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1351 } from '../c13/c1351';
import { Component1352 } from '../c13/c1352';
import { Component1353 } from '../c13/c1353';

interface Item450<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode450 { Compact, Expanded, Hidden }

export interface Component450Props extends BaseProps {
  label?: string;
  initialMode?: Mode450;
  children?: ReactNode;
}

function computeItems450(seed: number, size: number): Item450[] {
  const items: Item450[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 295) % 997 });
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

export function Component450({ id, depth, className, onSelect, label = 'Component 450', initialMode = Mode450.Compact }: Component450Props) {
  const [mode, setMode] = useState<Mode450>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems450(295, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode450.Compact ? Mode450.Expanded : Mode450.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode450.Hidden) return null;

  return (
    <section className={classNames('component-450', className, mode === Mode450.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode450.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1351 id={id + '-1351'} depth={depth + 1} onSelect={onSelect} />
        <Component1352 id={id + '-1352'} depth={depth + 1} onSelect={onSelect} />
        <Component1353 id={id + '-1353'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
