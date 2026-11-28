import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component217 } from '../c2/c217';
import { Component218 } from '../c2/c218';
import { Component219 } from '../c2/c219';

interface Item72<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode72 { Compact, Expanded, Hidden }

export interface Component72Props extends BaseProps {
  label?: string;
  initialMode?: Mode72;
  children?: ReactNode;
}

function computeItems72(seed: number, size: number): Item72[] {
  const items: Item72[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 948) % 997 });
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

export function Component72({ id, depth, className, onSelect, label = 'Component 72', initialMode = Mode72.Compact }: Component72Props) {
  const [mode, setMode] = useState<Mode72>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems72(948, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode72.Compact ? Mode72.Expanded : Mode72.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode72.Hidden) return null;

  return (
    <section className={classNames('component-72', className, mode === Mode72.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode72.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component217 id={id + '-217'} depth={depth + 1} onSelect={onSelect} />
        <Component218 id={id + '-218'} depth={depth + 1} onSelect={onSelect} />
        <Component219 id={id + '-219'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
