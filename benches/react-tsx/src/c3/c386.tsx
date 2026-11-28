import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1159 } from '../c11/c1159';
import { Component1160 } from '../c11/c1160';
import { Component1161 } from '../c11/c1161';

interface Item386<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode386 { Compact, Expanded, Hidden }

export interface Component386Props extends BaseProps {
  label?: string;
  initialMode?: Mode386;
  children?: ReactNode;
}

function computeItems386(seed: number, size: number): Item386[] {
  const items: Item386[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 539) % 997 });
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

export function Component386({ id, depth, className, onSelect, label = 'Component 386', initialMode = Mode386.Compact }: Component386Props) {
  const [mode, setMode] = useState<Mode386>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems386(539, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode386.Compact ? Mode386.Expanded : Mode386.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode386.Hidden) return null;

  return (
    <section className={classNames('component-386', className, mode === Mode386.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode386.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1159 id={id + '-1159'} depth={depth + 1} onSelect={onSelect} />
        <Component1160 id={id + '-1160'} depth={depth + 1} onSelect={onSelect} />
        <Component1161 id={id + '-1161'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
