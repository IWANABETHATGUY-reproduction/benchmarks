import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1411 } from '../c14/c1411';
import { Component1412 } from '../c14/c1412';
import { Component1413 } from '../c14/c1413';

interface Item470<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode470 { Compact, Expanded, Hidden }

export interface Component470Props extends BaseProps {
  label?: string;
  initialMode?: Mode470;
  children?: ReactNode;
}

function computeItems470(seed: number, size: number): Item470[] {
  const items: Item470[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 915) % 997 });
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

export function Component470({ id, depth, className, onSelect, label = 'Component 470', initialMode = Mode470.Compact }: Component470Props) {
  const [mode, setMode] = useState<Mode470>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems470(915, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode470.Compact ? Mode470.Expanded : Mode470.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode470.Hidden) return null;

  return (
    <section className={classNames('component-470', className, mode === Mode470.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode470.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1411 id={id + '-1411'} depth={depth + 1} onSelect={onSelect} />
        <Component1412 id={id + '-1412'} depth={depth + 1} onSelect={onSelect} />
        <Component1413 id={id + '-1413'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
