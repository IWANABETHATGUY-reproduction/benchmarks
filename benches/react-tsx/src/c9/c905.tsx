import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2716 } from '../c27/c2716';
import { Component2717 } from '../c27/c2717';
import { Component2718 } from '../c27/c2718';

interface Item905<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode905 { Compact, Expanded, Hidden }

export interface Component905Props extends BaseProps {
  label?: string;
  initialMode?: Mode905;
  children?: ReactNode;
}

function computeItems905(seed: number, size: number): Item905[] {
  const items: Item905[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 873) % 997 });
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

export function Component905({ id, depth, className, onSelect, label = 'Component 905', initialMode = Mode905.Compact }: Component905Props) {
  const [mode, setMode] = useState<Mode905>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems905(873, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode905.Compact ? Mode905.Expanded : Mode905.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode905.Hidden) return null;

  return (
    <section className={classNames('component-905', className, mode === Mode905.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode905.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2716 id={id + '-2716'} depth={depth + 1} onSelect={onSelect} />
        <Component2717 id={id + '-2717'} depth={depth + 1} onSelect={onSelect} />
        <Component2718 id={id + '-2718'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
