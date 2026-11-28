import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1750 } from '../c17/c1750';
import { Component1751 } from '../c17/c1751';
import { Component1752 } from '../c17/c1752';

interface Item583<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode583 { Compact, Expanded, Hidden }

export interface Component583Props extends BaseProps {
  label?: string;
  initialMode?: Mode583;
  children?: ReactNode;
}

function computeItems583(seed: number, size: number): Item583[] {
  const items: Item583[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 742) % 997 });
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

export function Component583({ id, depth, className, onSelect, label = 'Component 583', initialMode = Mode583.Compact }: Component583Props) {
  const [mode, setMode] = useState<Mode583>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems583(742, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode583.Compact ? Mode583.Expanded : Mode583.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode583.Hidden) return null;

  return (
    <section className={classNames('component-583', className, mode === Mode583.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode583.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1750 id={id + '-1750'} depth={depth + 1} onSelect={onSelect} />
        <Component1751 id={id + '-1751'} depth={depth + 1} onSelect={onSelect} />
        <Component1752 id={id + '-1752'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
