import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3103 } from '../c31/c3103';
import { Component3104 } from '../c31/c3104';
import { Component3105 } from '../c31/c3105';

interface Item1034<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1034 { Compact, Expanded, Hidden }

export interface Component1034Props extends BaseProps {
  label?: string;
  initialMode?: Mode1034;
  children?: ReactNode;
}

function computeItems1034(seed: number, size: number): Item1034[] {
  const items: Item1034[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 406) % 997 });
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

export function Component1034({ id, depth, className, onSelect, label = 'Component 1034', initialMode = Mode1034.Compact }: Component1034Props) {
  const [mode, setMode] = useState<Mode1034>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1034(406, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1034.Compact ? Mode1034.Expanded : Mode1034.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1034.Hidden) return null;

  return (
    <section className={classNames('component-1034', className, mode === Mode1034.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1034.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3103 id={id + '-3103'} depth={depth + 1} onSelect={onSelect} />
        <Component3104 id={id + '-3104'} depth={depth + 1} onSelect={onSelect} />
        <Component3105 id={id + '-3105'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
