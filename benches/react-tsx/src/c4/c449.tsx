import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1348 } from '../c13/c1348';
import { Component1349 } from '../c13/c1349';
import { Component1350 } from '../c13/c1350';

interface Item449<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode449 { Compact, Expanded, Hidden }

export interface Component449Props extends BaseProps {
  label?: string;
  initialMode?: Mode449;
  children?: ReactNode;
}

function computeItems449(seed: number, size: number): Item449[] {
  const items: Item449[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 133) % 997 });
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

export function Component449({ id, depth, className, onSelect, label = 'Component 449', initialMode = Mode449.Compact }: Component449Props) {
  const [mode, setMode] = useState<Mode449>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems449(133, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode449.Compact ? Mode449.Expanded : Mode449.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode449.Hidden) return null;

  return (
    <section className={classNames('component-449', className, mode === Mode449.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode449.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1348 id={id + '-1348'} depth={depth + 1} onSelect={onSelect} />
        <Component1349 id={id + '-1349'} depth={depth + 1} onSelect={onSelect} />
        <Component1350 id={id + '-1350'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
