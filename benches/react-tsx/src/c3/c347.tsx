import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1042 } from '../c10/c1042';
import { Component1043 } from '../c10/c1043';
import { Component1044 } from '../c10/c1044';

interface Item347<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode347 { Compact, Expanded, Hidden }

export interface Component347Props extends BaseProps {
  label?: string;
  initialMode?: Mode347;
  children?: ReactNode;
}

function computeItems347(seed: number, size: number): Item347[] {
  const items: Item347[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 913) % 997 });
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

export function Component347({ id, depth, className, onSelect, label = 'Component 347', initialMode = Mode347.Compact }: Component347Props) {
  const [mode, setMode] = useState<Mode347>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems347(913, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode347.Compact ? Mode347.Expanded : Mode347.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode347.Hidden) return null;

  return (
    <section className={classNames('component-347', className, mode === Mode347.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode347.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1042 id={id + '-1042'} depth={depth + 1} onSelect={onSelect} />
        <Component1043 id={id + '-1043'} depth={depth + 1} onSelect={onSelect} />
        <Component1044 id={id + '-1044'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
