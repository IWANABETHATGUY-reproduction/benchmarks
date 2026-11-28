import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4681 } from '../c46/c4681';
import { Component4682 } from '../c46/c4682';
import { Component4683 } from '../c46/c4683';

interface Item1560<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1560 { Compact, Expanded, Hidden }

export interface Component1560Props extends BaseProps {
  label?: string;
  initialMode?: Mode1560;
  children?: ReactNode;
}

function computeItems1560(seed: number, size: number): Item1560[] {
  const items: Item1560[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 316) % 997 });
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

export function Component1560({ id, depth, className, onSelect, label = 'Component 1560', initialMode = Mode1560.Compact }: Component1560Props) {
  const [mode, setMode] = useState<Mode1560>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1560(316, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1560.Compact ? Mode1560.Expanded : Mode1560.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1560.Hidden) return null;

  return (
    <section className={classNames('component-1560', className, mode === Mode1560.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1560.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4681 id={id + '-4681'} depth={depth + 1} onSelect={onSelect} />
        <Component4682 id={id + '-4682'} depth={depth + 1} onSelect={onSelect} />
        <Component4683 id={id + '-4683'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
