import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4105 } from '../c41/c4105';
import { Component4106 } from '../c41/c4106';
import { Component4107 } from '../c41/c4107';

interface Item1368<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1368 { Compact, Expanded, Hidden }

export interface Component1368Props extends BaseProps {
  label?: string;
  initialMode?: Mode1368;
  children?: ReactNode;
}

function computeItems1368(seed: number, size: number): Item1368[] {
  const items: Item1368[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 725) % 997 });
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

export function Component1368({ id, depth, className, onSelect, label = 'Component 1368', initialMode = Mode1368.Compact }: Component1368Props) {
  const [mode, setMode] = useState<Mode1368>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1368(725, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1368.Compact ? Mode1368.Expanded : Mode1368.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1368.Hidden) return null;

  return (
    <section className={classNames('component-1368', className, mode === Mode1368.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1368.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4105 id={id + '-4105'} depth={depth + 1} onSelect={onSelect} />
        <Component4106 id={id + '-4106'} depth={depth + 1} onSelect={onSelect} />
        <Component4107 id={id + '-4107'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
