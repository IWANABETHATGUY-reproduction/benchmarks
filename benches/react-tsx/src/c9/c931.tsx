import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2794 } from '../c27/c2794';
import { Component2795 } from '../c27/c2795';
import { Component2796 } from '../c27/c2796';

interface Item931<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode931 { Compact, Expanded, Hidden }

export interface Component931Props extends BaseProps {
  label?: string;
  initialMode?: Mode931;
  children?: ReactNode;
}

function computeItems931(seed: number, size: number): Item931[] {
  const items: Item931[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 110) % 997 });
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

export function Component931({ id, depth, className, onSelect, label = 'Component 931', initialMode = Mode931.Compact }: Component931Props) {
  const [mode, setMode] = useState<Mode931>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems931(110, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode931.Compact ? Mode931.Expanded : Mode931.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode931.Hidden) return null;

  return (
    <section className={classNames('component-931', className, mode === Mode931.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode931.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2794 id={id + '-2794'} depth={depth + 1} onSelect={onSelect} />
        <Component2795 id={id + '-2795'} depth={depth + 1} onSelect={onSelect} />
        <Component2796 id={id + '-2796'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
