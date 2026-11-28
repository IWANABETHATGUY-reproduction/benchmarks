import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2707 } from '../c27/c2707';
import { Component2708 } from '../c27/c2708';
import { Component2709 } from '../c27/c2709';

interface Item902<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode902 { Compact, Expanded, Hidden }

export interface Component902Props extends BaseProps {
  label?: string;
  initialMode?: Mode902;
  children?: ReactNode;
}

function computeItems902(seed: number, size: number): Item902[] {
  const items: Item902[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 703) % 997 });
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

export function Component902({ id, depth, className, onSelect, label = 'Component 902', initialMode = Mode902.Compact }: Component902Props) {
  const [mode, setMode] = useState<Mode902>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems902(703, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode902.Compact ? Mode902.Expanded : Mode902.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode902.Hidden) return null;

  return (
    <section className={classNames('component-902', className, mode === Mode902.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode902.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2707 id={id + '-2707'} depth={depth + 1} onSelect={onSelect} />
        <Component2708 id={id + '-2708'} depth={depth + 1} onSelect={onSelect} />
        <Component2709 id={id + '-2709'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
