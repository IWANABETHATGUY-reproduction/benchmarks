import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1171 } from '../c11/c1171';
import { Component1172 } from '../c11/c1172';
import { Component1173 } from '../c11/c1173';

interface Item390<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode390 { Compact, Expanded, Hidden }

export interface Component390Props extends BaseProps {
  label?: string;
  initialMode?: Mode390;
  children?: ReactNode;
}

function computeItems390(seed: number, size: number): Item390[] {
  const items: Item390[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 145) % 997 });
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

export function Component390({ id, depth, className, onSelect, label = 'Component 390', initialMode = Mode390.Compact }: Component390Props) {
  const [mode, setMode] = useState<Mode390>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems390(145, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode390.Compact ? Mode390.Expanded : Mode390.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode390.Hidden) return null;

  return (
    <section className={classNames('component-390', className, mode === Mode390.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode390.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1171 id={id + '-1171'} depth={depth + 1} onSelect={onSelect} />
        <Component1172 id={id + '-1172'} depth={depth + 1} onSelect={onSelect} />
        <Component1173 id={id + '-1173'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
