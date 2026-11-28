import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component901 } from '../c9/c901';
import { Component902 } from '../c9/c902';
import { Component903 } from '../c9/c903';

interface Item300<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode300 { Compact, Expanded, Hidden }

export interface Component300Props extends BaseProps {
  label?: string;
  initialMode?: Mode300;
  children?: ReactNode;
}

function computeItems300(seed: number, size: number): Item300[] {
  const items: Item300[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 759) % 997 });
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

export function Component300({ id, depth, className, onSelect, label = 'Component 300', initialMode = Mode300.Compact }: Component300Props) {
  const [mode, setMode] = useState<Mode300>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems300(759, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode300.Compact ? Mode300.Expanded : Mode300.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode300.Hidden) return null;

  return (
    <section className={classNames('component-300', className, mode === Mode300.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode300.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component901 id={id + '-901'} depth={depth + 1} onSelect={onSelect} />
        <Component902 id={id + '-902'} depth={depth + 1} onSelect={onSelect} />
        <Component903 id={id + '-903'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
