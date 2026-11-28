import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3904 } from '../c39/c3904';
import { Component3905 } from '../c39/c3905';
import { Component3906 } from '../c39/c3906';

interface Item1301<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1301 { Compact, Expanded, Hidden }

export interface Component1301Props extends BaseProps {
  label?: string;
  initialMode?: Mode1301;
  children?: ReactNode;
}

function computeItems1301(seed: number, size: number): Item1301[] {
  const items: Item1301[] = [];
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

export function Component1301({ id, depth, className, onSelect, label = 'Component 1301', initialMode = Mode1301.Compact }: Component1301Props) {
  const [mode, setMode] = useState<Mode1301>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1301(406, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1301.Compact ? Mode1301.Expanded : Mode1301.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1301.Hidden) return null;

  return (
    <section className={classNames('component-1301', className, mode === Mode1301.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1301.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3904 id={id + '-3904'} depth={depth + 1} onSelect={onSelect} />
        <Component3905 id={id + '-3905'} depth={depth + 1} onSelect={onSelect} />
        <Component3906 id={id + '-3906'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
