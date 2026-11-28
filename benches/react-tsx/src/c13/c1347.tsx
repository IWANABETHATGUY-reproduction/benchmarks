import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4042 } from '../c40/c4042';
import { Component4043 } from '../c40/c4043';
import { Component4044 } from '../c40/c4044';

interface Item1347<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1347 { Compact, Expanded, Hidden }

export interface Component1347Props extends BaseProps {
  label?: string;
  initialMode?: Mode1347;
  children?: ReactNode;
}

function computeItems1347(seed: number, size: number): Item1347[] {
  const items: Item1347[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 164) % 997 });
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

export function Component1347({ id, depth, className, onSelect, label = 'Component 1347', initialMode = Mode1347.Compact }: Component1347Props) {
  const [mode, setMode] = useState<Mode1347>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1347(164, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1347.Compact ? Mode1347.Expanded : Mode1347.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1347.Hidden) return null;

  return (
    <section className={classNames('component-1347', className, mode === Mode1347.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1347.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4042 id={id + '-4042'} depth={depth + 1} onSelect={onSelect} />
        <Component4043 id={id + '-4043'} depth={depth + 1} onSelect={onSelect} />
        <Component4044 id={id + '-4044'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
