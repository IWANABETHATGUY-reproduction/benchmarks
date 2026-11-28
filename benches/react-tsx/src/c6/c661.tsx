import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1984 } from '../c19/c1984';
import { Component1985 } from '../c19/c1985';
import { Component1986 } from '../c19/c1986';

interface Item661<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode661 { Compact, Expanded, Hidden }

export interface Component661Props extends BaseProps {
  label?: string;
  initialMode?: Mode661;
  children?: ReactNode;
}

function computeItems661(seed: number, size: number): Item661[] {
  const items: Item661[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 15) % 997 });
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

export function Component661({ id, depth, className, onSelect, label = 'Component 661', initialMode = Mode661.Compact }: Component661Props) {
  const [mode, setMode] = useState<Mode661>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems661(15, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode661.Compact ? Mode661.Expanded : Mode661.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode661.Hidden) return null;

  return (
    <section className={classNames('component-661', className, mode === Mode661.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode661.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1984 id={id + '-1984'} depth={depth + 1} onSelect={onSelect} />
        <Component1985 id={id + '-1985'} depth={depth + 1} onSelect={onSelect} />
        <Component1986 id={id + '-1986'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
