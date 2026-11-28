import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1468 } from '../c14/c1468';
import { Component1469 } from '../c14/c1469';
import { Component1470 } from '../c14/c1470';

interface Item489<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode489 { Compact, Expanded, Hidden }

export interface Component489Props extends BaseProps {
  label?: string;
  initialMode?: Mode489;
  children?: ReactNode;
}

function computeItems489(seed: number, size: number): Item489[] {
  const items: Item489[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 387) % 997 });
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

export function Component489({ id, depth, className, onSelect, label = 'Component 489', initialMode = Mode489.Compact }: Component489Props) {
  const [mode, setMode] = useState<Mode489>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems489(387, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode489.Compact ? Mode489.Expanded : Mode489.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode489.Hidden) return null;

  return (
    <section className={classNames('component-489', className, mode === Mode489.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode489.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1468 id={id + '-1468'} depth={depth + 1} onSelect={onSelect} />
        <Component1469 id={id + '-1469'} depth={depth + 1} onSelect={onSelect} />
        <Component1470 id={id + '-1470'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
