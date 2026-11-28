import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2608 } from '../c26/c2608';
import { Component2609 } from '../c26/c2609';
import { Component2610 } from '../c26/c2610';

interface Item869<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode869 { Compact, Expanded, Hidden }

export interface Component869Props extends BaseProps {
  label?: string;
  initialMode?: Mode869;
  children?: ReactNode;
}

function computeItems869(seed: number, size: number): Item869[] {
  const items: Item869[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 21) % 997 });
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

export function Component869({ id, depth, className, onSelect, label = 'Component 869', initialMode = Mode869.Compact }: Component869Props) {
  const [mode, setMode] = useState<Mode869>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems869(21, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode869.Compact ? Mode869.Expanded : Mode869.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode869.Hidden) return null;

  return (
    <section className={classNames('component-869', className, mode === Mode869.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode869.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2608 id={id + '-2608'} depth={depth + 1} onSelect={onSelect} />
        <Component2609 id={id + '-2609'} depth={depth + 1} onSelect={onSelect} />
        <Component2610 id={id + '-2610'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
