import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component139 } from '../c1/c139';
import { Component140 } from '../c1/c140';
import { Component141 } from '../c1/c141';

interface Item46<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode46 { Compact, Expanded, Hidden }

export interface Component46Props extends BaseProps {
  label?: string;
  initialMode?: Mode46;
  children?: ReactNode;
}

function computeItems46(seed: number, size: number): Item46[] {
  const items: Item46[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 264) % 997 });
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

export function Component46({ id, depth, className, onSelect, label = 'Component 46', initialMode = Mode46.Compact }: Component46Props) {
  const [mode, setMode] = useState<Mode46>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems46(264, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode46.Compact ? Mode46.Expanded : Mode46.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode46.Hidden) return null;

  return (
    <section className={classNames('component-46', className, mode === Mode46.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode46.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component139 id={id + '-139'} depth={depth + 1} onSelect={onSelect} />
        <Component140 id={id + '-140'} depth={depth + 1} onSelect={onSelect} />
        <Component141 id={id + '-141'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
